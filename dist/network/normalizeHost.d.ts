/**
 * Node's `new URL()` does NOT canonicalize numeric IPv4 forms the way browsers do:
 * `http://2130706433/` keeps hostname '2130706433'. dns.lookup() of that string is
 * undefined behavior. Normalize decimal / hex / octal / dotted-mixed numeric hosts to
 * canonical dotted-quad here so the IP blocklist can see them. Returns the original
 * hostname unchanged if it is not a numeric IPv4 form.
 */
export declare function normalizeNumericHost(hostname: string): string;
