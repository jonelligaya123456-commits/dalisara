import { z } from "zod";
export { parseSearchEntries } from "./search-params";

z.config({ jitless: true });

export const guestDetailsSchema = z.object({
  fullName: z.string().trim().min(2, "Enter the lead guest's full name.").max(100, "Keep the full name to 100 characters or fewer."),
  email: z.email("Enter a valid email address.").max(200),
  phone: z.string().trim().max(40, "Keep the phone number to 40 characters or fewer.").refine((value) => value === "" || (value.match(/\d/g)?.length ?? 0) >= 6, "Enter a usable international phone number or leave it blank.").optional(),
});
