import { createClient } from "https://esm.sh/genlayer-js@2.2.1";
import { studioDevnet } from "https://esm.sh/genlayer-js@2.2.1/chains";

const CONTRACT = "0xEDC943E38F084A932FD47260BCE3E5dEc099f7cf";
const chain = {
  ...studioDevnet,
  id: 61997,
  rpcUrls: { default: { http: ["https://studio-next.genlayer.com/api"] } }
};
const client = createClient({ chain });
const status = document.getElementById("liveStatus");
const data = document.getElementById("liveData");

try {
  const count = await client.readContract({ address: CONTRACT, functionName: "get_count", args: [] });
  const latest = await client.readContract({ address: CONTRACT, functionName: "get_latest", args: [] });
  status.textContent = "Live read from Studio Next succeeded.";
  data.textContent = "get_count: " + String(count) + "\n\nlatest: " + String(latest);
} catch (error) {
  status.textContent = "Live read is warming up. Contract evidence is linked in the README.";
  data.textContent = String(error && error.message ? error.message : error);
}
