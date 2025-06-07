export function makeUrlsAbsolute<T>(obj: T, baseUrl: string): T {
  if (Array.isArray(obj)) {
    return obj.map((item) => makeUrlsAbsolute(item, baseUrl)) as T;
  }

  if (obj !== null && typeof obj === 'object') {
    const newObj = {} as Record<string, unknown>;

    for (const [key, value] of Object.entries(obj)) {
      if (typeof value === 'string' && key === 'url' && value.startsWith('/')) {
        newObj[key] = `${baseUrl}${value}`;
      } else {
        newObj[key] = makeUrlsAbsolute(value, baseUrl);
      }
    }

    return newObj as T;
  }

  return obj;
}