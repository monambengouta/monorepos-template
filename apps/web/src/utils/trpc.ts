import { createTRPCContext } from "@trpc/tanstack-react-query";
import type { AppRouter } from "@share-agent/api/routers/index";

export const { TRPCProvider, useTRPC, useTRPCClient } =
	createTRPCContext<AppRouter>();
