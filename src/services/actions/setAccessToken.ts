"use server";

import { cookies } from "next/headers";

export const setAccessToken = async (token: string) => {
  (await cookies()).set("accessToken", token);
};
