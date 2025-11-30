import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  clients: router({
    list: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) return [];
      const { getClientsByUserId } = await import("../server/db");
      return getClientsByUserId(ctx.user.id);
    }),
    get: publicProcedure.input((val) => {
      if (typeof val !== "object" || val === null || !("id" in val)) throw new Error("Invalid input");
      return val as { id: number };
    }).query(async ({ ctx, input }) => {
      if (!ctx.user) return null;
      const { getClientById } = await import("../server/db");
      return getClientById(input.id, ctx.user.id);
    }),
    create: publicProcedure.input((val) => {
      if (typeof val !== "object" || val === null) throw new Error("Invalid input");
      return val as any;
    }).mutation(async ({ ctx, input }) => {
      if (!ctx.user) throw new Error("Not authenticated");
      const { createClient } = await import("../server/db");
      return createClient({ ...input, userId: ctx.user.id });
    }),
    update: publicProcedure.input((val) => {
      if (typeof val !== "object" || val === null) throw new Error("Invalid input");
      return val as any;
    }).mutation(async ({ ctx, input }) => {
      if (!ctx.user) throw new Error("Not authenticated");
      const { updateClient } = await import("../server/db");
      const { id, ...data } = input;
      return updateClient(id, ctx.user.id, data);
    }),
    delete: publicProcedure.input((val) => {
      if (typeof val !== "object" || val === null || !("id" in val)) throw new Error("Invalid input");
      return val as { id: number };
    }).mutation(async ({ ctx, input }) => {
      if (!ctx.user) throw new Error("Not authenticated");
      const { deleteClient } = await import("../server/db");
      return deleteClient(input.id, ctx.user.id);
    }),
  })
});

export type AppRouter = typeof appRouter;
