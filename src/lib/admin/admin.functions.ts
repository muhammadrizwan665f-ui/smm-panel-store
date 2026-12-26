import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

function ok(data: unknown) {
  return JSON.stringify({ success: true, data });
}
function fail(message: string) {
  return JSON.stringify({ success: false, message, data: [] });
}

async function assertAdmin(context: any) {
  const { isAdminUser } = await import("@/lib/settings/branding.server");
  if (!(await isAdminUser(context.userId ? String(context.userId) : null, context.supabase))) {
    throw new Error("Forbidden");
  }
}

export const adminGetProvider = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => d as { id: string })
  .handler(async ({ data, context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const { data: row, error } = await supabaseAdmin
      .from("providers")
      .select("id, name, api_url, api_version, currency, status, balance, notes, last_sync, last_balance_check, created_at")
      .eq("id", data.id)
      .maybeSingle();
    if (error) return fail(error.message);
    return ok(row);
  });

export const adminListProviderServices = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => (d ?? {}) as { providerId?: string; search?: string; limit?: number })
  .handler(async ({ data, context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    let q = supabaseAdmin
      .from("provider_services")
      .select("*, provider:providers(id, name, currency)")
      .order("name", { ascending: true })
      .limit(data?.limit ?? 500);
    if (data?.providerId) q = q.eq("provider_id", data.providerId);
    if (data?.search) q = q.ilike("name", `%${data.search}%`);
    const { data: rows, error } = await q;
    if (error) return fail(error.message);
    return ok(rows ?? []);
  });

export const adminListCategories = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const { data, error } = await supabaseAdmin
      .from("service_categories")
      .select("*")
      .eq("service_type", "api")
      .order("display_order", { ascending: true })
      .order("name", { ascending: true });
    if (error) return fail(error.message);
    return ok(data ?? []);
  });

export const adminSaveCategory = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => d as { id?: string; name: string; icon?: string; status?: string; parent_category_id?: string | null })
  .handler(async ({ data, context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const payload = {
      name: data.name,
      icon: data.icon ?? null,
      status: data.status ?? "active",
      parent_category_id: data.parent_category_id ?? null,
    };
    const { error } = data.id
      ? await supabaseAdmin.from("service_categories").update(payload as any).eq("id", data.id)
      : await supabaseAdmin.from("service_categories").insert(payload as any);
    if (error) return fail(error.message);
    return ok(true);
  });

export const adminSaveService = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => d as { id: string; icon?: string; status?: string; name?: string; category_id?: string; discount_percent?: number })
  .handler(async ({ data, context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const { id, ...payload } = data;
    const { error } = await supabaseAdmin.from("services").update(payload).eq("id", id);
    if (error) return fail(error.message);
    return ok(true);
  });

export const adminDeleteCategory = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => d as { id: string })
  .handler(async ({ data, context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const { error } = await supabaseAdmin.from("service_categories").delete().eq("id", data.id);
    if (error) return fail(error.message);
    return ok(true);
  });

export const adminListUsers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context);
    const supabaseAdmin = (context as any)?.supabase;

    // Email now lives directly on profiles (captured at signup via
    // complete_my_profile — see migration 20260908010000) so this no longer
    // needs auth.admin.listUsers(), which requires the service-role key.
    // Note: users who registered before this fix will show a blank email
    // until they next log in (their profile row predates this column).
    const { data: profiles, error: profileError } = await supabaseAdmin
      .from("profiles")
      .select("id, mobile_number, email, wallet_balance, status, created_at")
      .order("created_at", { ascending: false })
      .limit(500);

    if (profileError) return fail(profileError.message);
    return ok(profiles ?? []);
  });

/** Admin: read-only snapshot of a user (profile, orders, transactions,
 * referrals) — works without the service-role key, unlike real impersonation. */
/** Admin: pending mobile password-reset OTPs to relay via WhatsApp. */
export const adminListPasswordResetRequests = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context);
    const supabase = (context as any)?.supabase;
    const { data, error } = await supabase
      .from("password_reset_otps")
      .select("id, mobile_number, identifier, otp, used, expires_at, created_at")
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) return fail(error.message);
    return ok(data ?? []);
  });

export const adminViewUser = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => z.object({ userId: z.string() }).parse(d?.data ?? d))
  .handler(async ({ data, context }) => {
    const supabase = (context as any)?.supabase;
    const { data: result, error } = await supabase.rpc("admin_view_user", { p_user_id: data.userId });
    if (error) return fail(error.message);
    return ok(result);
  });

export const adminImpersonateUser = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => z.object({ userId: z.string() }).parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);

    // auth.admin.getUserById / generateLink are privileged Supabase Auth API
    // calls — they require the real service-role client. The regular
    // (anon-key) client used everywhere else always returned an error here,
    // which is why this previously failed with "User not found" for every
    // user, real or not.
    const { supabaseAdmin: serviceClient } = await import("@/integrations/supabase/client.server");

    // Safety check: is the targeted user a real user?
    const { data: user, error: userError } = await serviceClient.auth.admin.getUserById(data.userId);
    if (userError || !user?.user) return fail("User not found");

    // Generate a magic link / recovery link that we can extract tokens from
    // or just generate a login link. generateLink is the most flexible.
    const { data: linkData, error: linkError } = await serviceClient.auth.admin.generateLink({
      type: 'magiclink',
      email: user.user.email!,
    });

    if (linkError) return fail(linkError.message);

    // Extract tokens from the generated URL
    const url = new URL(linkData.properties.action_link);
    const hash = url.hash.substring(1); // remove #
    const params = new URLSearchParams(hash);
    
    const access_token = params.get('access_token');
    const refresh_token = params.get('refresh_token');

    if (!access_token || !refresh_token) {
      return fail("Failed to generate impersonation tokens");
    }

    return ok({ access_token, refresh_token });
  });

export const adminListTransactions = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const { data, error } = await supabaseAdmin
      .from("wallet_transactions")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) return fail(error.message);
    const rows = data ?? [];
    const ids = [...new Set(rows.map((r: any) => r.user_id).filter(Boolean))];
    let profiles: Record<string, any> = {};
    if (ids.length) {
      const { data: profs } = await supabaseAdmin.from("profiles").select("id, mobile_number").in("id", ids);
      (profs ?? []).forEach((p: any) => { profiles[p.id] = p; });
    }
    return ok(rows.map((r: any) => ({ ...r, profile: profiles[r.user_id] ?? null })));
  });

export const adminListOrders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const { data, error } = await supabaseAdmin
      .from("orders")
      .select("*, service:services(name)")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) return fail(error.message);
    const rows = data ?? [];
    const ids = [...new Set(rows.map((r: any) => r.user_id).filter(Boolean))];
    let profiles: Record<string, any> = {};
    if (ids.length) {
      const { data: profs } = await supabaseAdmin.from("profiles").select("id, mobile_number").in("id", ids);
      (profs ?? []).forEach((p: any) => { profiles[p.id] = p; });
    }
    return ok(rows.map((r: any) => ({ ...r, user: profiles[r.user_id] ?? null })));
  });

export const adminListApiLogs = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const { data, error } = await supabaseAdmin
      .from("provider_api_logs")
      .select("id, operation, status_code, is_success, created_at, provider:providers(name)")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) return fail(error.message);
    return ok(data ?? []);
  });

export const adminGetReports = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const counts = async (table: string) => {
      const { count, error } = await (supabaseAdmin.from(table as any) as any).select("*", { count: "exact", head: true });
      if (error) throw new Error(`${table}: ${error.message}`);
      return count ?? 0;
    };
    try {
      const [users, services, providerServices, providers, orders, categories] = await Promise.all([
        counts("profiles"),
        counts("services"),
        counts("provider_services"),
        counts("providers"),
        counts("orders"),
        counts("service_categories"),
      ]);
      const { data: orderRows, error } = await supabaseAdmin
        .from("orders")
        .select("price, provider_cost, status")
        .limit(2000);
      if (error) throw new Error(error.message);
      const revenue = (orderRows ?? []).reduce((s: number, o: any) => s + Number(o.price || 0), 0);
      const cost = (orderRows ?? []).reduce((s: number, o: any) => s + Number(o.provider_cost || 0), 0);
      return ok({ users, services, providerServices, providers, orders, categories, revenue, cost, profit: revenue - cost });
    } catch (e: any) {
      return fail(e.message);
    }
  });

export const adminGetMapping = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const { data, error } = await supabaseAdmin
      .from("services")
      .select("id, name, status, provider_service_id, provider:providers(id, name), category:service_categories(id, name)")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) return fail(error.message);
    return ok(data ?? []);
  });

export const adminListSiteSettings = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const { data, error } = await supabaseAdmin.from("site_settings").select("*").order("key");
    if (error) return fail(error.message);
    return ok(data ?? []);
  });

export const adminDeleteProvider = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data, context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    
    // 1. Deactivate all services linked to this provider first for safety
    await (supabaseAdmin
      .from('services')
      .update({ status: 'inactive' } as any) as any)
      .eq(('provider_id' as any), data.id);
      
    // 2. Delete the provider
    const { error } = await supabaseAdmin
      .from("providers")
      .delete()
      .eq("id", data.id);
      
    if (error) return fail(error.message);
    return ok(true);
  });

export const adminUpdateProviderStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => z.object({ id: z.string(), status: z.string() }).parse(d))
  .handler(async ({ data, context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    
    const { error } = await supabaseAdmin
      .from("providers")
      .update({ status: data.status })
      .eq(('id' as any), data.id);
      
    // If provider is deactivated, deactivate its services too
    if (data.status === 'inactive') {
      await (supabaseAdmin
        .from('services')
        .update({ status: 'inactive' } as any) as any)
        .eq(('provider_id' as any), data.id);
    }
    
    if (error) return fail(error.message);
    return ok(true);
  });

export const adminBulkUpdateCategoryIcons = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => z.object({ icon: z.string(), categoryIds: z.array(z.string()).optional() }).parse(d))
  .handler(async ({ data, context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    
    let query = supabaseAdmin.from("service_categories").update({ icon: data.icon });
    
    if (data.categoryIds && data.categoryIds.length > 0) {
      query = query.in("id", data.categoryIds);
    } else {
      // If no IDs provided, update all active categories
      query = query.eq("status", "active");
    }
    
    const { error } = await query;
    if (error) return fail(error.message);
    return ok(true);
  });

/**
 * Bulk-sets one icon on every service whose NAME contains a given keyword —
 * e.g. set one icon for every "Likes" service across every platform in a
 * single action, instead of doing it one-by-one or one-category-at-a-time.
 */
export const adminBulkUpdateServiceIconsByKeyword = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => z.object({ keyword: z.string().min(1), icon: z.string().min(1) }).parse(d))
  .handler(async ({ data, context }) => {
    const supabaseAdmin = (context as any)?.supabase;

    const { data: matches, error: findError } = await supabaseAdmin
      .from("services")
      .select("id")
      .ilike("name", `%${data.keyword}%`);
    if (findError) return fail(findError.message);
    if (!matches || matches.length === 0) return ok({ updated: 0 });

    const { error } = await supabaseAdmin
      .from("services")
      .update({ icon: data.icon })
      .in("id", matches.map((s: any) => s.id));
    if (error) return fail(error.message);

    return ok({ updated: matches.length });
  });

export const adminAdjustWallet = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => z.object({ userId: z.string(), amount: z.number(), type: z.enum(['add', 'cut']), description: z.string().optional() }).parse(d))
  .handler(async ({ data, context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    
    const { data: profile, error: fetchError } = await supabaseAdmin
      .from("profiles")
      .select("wallet_balance")
      .eq("id", data.userId)
      .single();
      
    if (fetchError) return fail(fetchError.message);
    
    const currentBalance = Number(profile.wallet_balance || 0);
    const adjustment = data.type === 'add' ? data.amount : -data.amount;
    const newBalance = currentBalance + adjustment;
    
    if (newBalance < 0 && data.type === 'cut') {
      return fail("Insufficient balance to deduct this amount.");
    }
    
    const { error: updateError } = await supabaseAdmin
      .from("profiles")
      .update({ wallet_balance: newBalance })
      .eq("id", data.userId);
      
    if (updateError) return fail(updateError.message);
    
    await supabaseAdmin.from("wallet_transactions").insert({
      user_id: data.userId,
      amount: adjustment,
      type: data.type === 'add' ? 'deposit' : 'manual_adjustment',
      status: 'completed',
      description: data.description || `Admin ${data.type} adjustment`
    });
    
    return ok({ newBalance });
  });

export const adminListBlogPosts = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const { data, error } = await supabaseAdmin
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) return fail(error.message);
    return ok(data ?? []);
  });

function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const adminSaveBlogPost = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => d as {
    id?: string;
    title: string;
    slug?: string;
    excerpt?: string;
    content: string;
    cover_image_url?: string | null;
    status: "draft" | "published";
    author_name?: string;
  })
  .handler(async ({ data, context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const slug = data.slug?.trim() ? slugify(data.slug) : slugify(data.title);

    const payload: any = {
      title: data.title,
      slug,
      excerpt: data.excerpt ?? null,
      content: data.content,
      cover_image_url: data.cover_image_url ?? null,
      status: data.status,
      author_name: data.author_name ?? null,
    };
    if (data.status === "published") {
      payload.published_at = new Date().toISOString();
    }

    const { error } = data.id
      ? await supabaseAdmin.from("blog_posts").update(payload).eq("id", data.id)
      : await supabaseAdmin.from("blog_posts").insert(payload);

    if (error) return fail(error.message);
    return ok(true);
  });

export const adminDeleteBlogPost = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: any) => d as { id: string })
  .handler(async ({ data, context }) => {
    const supabaseAdmin = (context as any)?.supabase;
    const { error } = await supabaseAdmin.from("blog_posts").delete().eq("id", data.id);
    if (error) return fail(error.message);
    return ok(true);
  });


