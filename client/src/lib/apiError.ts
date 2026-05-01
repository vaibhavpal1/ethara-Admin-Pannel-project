export function getApiErrorMessage(err: any, fallback = "Request failed") {
  return (
    err?.response?.data?.message ||
    err?.message ||
    fallback
  );
}
