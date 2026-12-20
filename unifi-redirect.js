// Surge-UniFi v1.0.0 — Home Wi-Fi only, fail open.
(function () {
  var result = {};
  function isPrivateIPv4(ip) {
    if (!/^(?:0|[1-9][0-9]{0,2})(?:\.(?:0|[1-9][0-9]{0,2})){3}$/.test(ip)) return false;
    var p = ip.split(".").map(Number);
    if (p.some(function (n) { return n > 255; })) return false;
    return p[0] === 10 ||
      (p[0] === 172 && p[1] >= 16 && p[1] <= 31) ||
      (p[0] === 192 && p[1] === 168);
  }
  try {
    var args = typeof $argument === "string" ? $argument.split("|") : [];
    var ssid = args[0] || "";
    var ip = args[1] || "";
    var wifi = typeof $network !== "undefined" && $network && $network.wifi;
    var method = String($request.method || "").toUpperCase();
    if (args.length === 2 && ssid && isPrivateIPv4(ip) &&
        wifi && wifi.ssid === ssid &&
        (method === "GET" || method === "HEAD") &&
        /^https:\/\/unifi\.ui\.com\/?(?:\?[^#]*)?$/.test($request.url)) {
      result = {
        response: {
          status: 302,
          headers: {
            "Location": "https://" + ip + "/",
            "Cache-Control": "no-store, no-cache, must-revalidate",
            "Pragma": "no-cache",
            "Expires": "0"
          },
          body: ""
        }
      };
    }
  } catch (e) {
    // Unknown network or invalid parameters: continue the original request.
  }
  $done(result);
})();
