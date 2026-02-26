export const Status = {
  SUCCESS: "Signup Sucessfully",
  FAIL_IN_SIGNUP: "Error in SignUp",
  INTERNAL: "Internal Server Error",
} as const;

export type StatusType = typeof Status[keyof typeof Status];