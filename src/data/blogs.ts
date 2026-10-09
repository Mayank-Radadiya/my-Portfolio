export interface BlogSection {
  title?: string;
  paragraphs?: readonly string[];
  codeBlock?: {
    language: string;
    code: string;
    filename?: string;
  };
  callout?: {
    title?: string;
    items?: readonly string[];
    text?: string;
  };
  cards?: readonly {
    title: string;
    description?: string;
    items?: readonly string[];
  }[];
  table?: {
    headers: readonly string[];
    rows: readonly (readonly string[])[];
  };
  diagram?: {
    src: string;
    alt: string;
    caption?: string;
  };
  stats?: readonly {
    val: string;
    label: string;
  }[];
  steps?: readonly {
    step: string;
    title: string;
    details: readonly string[];
  }[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: readonly string[];
  author: string;
  publishedAt: string;
  readTime: string;
  image: string;
  content: string;
  sections: readonly BlogSection[];
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    id: "how-dns-resolution-works",
    slug: "how-dns-resolution-works",
    title: "How DNS Resolution Works",
    description:
      "A deep dive into how DNS resolution works end-to-end, covering recursive resolvers, root servers, TLD servers, authoritative name servers, and practical usage of the dig command.",
    category: "Network Architecture",
    tags: ["networking", "systems", "dns"],
    author: "Mayank R.",
    publishedAt: "2026-01-18",
    readTime: "7 min read",
    image:
      "https://media.geeksforgeeks.org/wp-content/uploads/20250423151312675710/DNS-SERVER.webp",
    content: `
# How DNS Resolution Works

DNS (Domain Name System) is the phonebook of the internet. Humans access websites using domain names like \`google.com\` or \`github.com\`, but internet devices communicate via IP addresses (such as \`142.250.190.46\`). DNS translates human-readable domain names into machine-readable IP addresses.

Behind every simple URL lookup is a distributed, hierarchical resolution process involving recursive resolvers, root name servers, top-level domain (TLD) servers, and authoritative name servers.

## What is DNS?
DNS translates domain names to the IP address where the service is actually hosted. When you enter a web address, your computer does not immediately know where to connect. Instead, it queries a series of DNS servers until the authoritative IP address is retrieved and cached.

## The dig Command
The \`dig\` (Domain Information Groper) command is an essential CLI diagnostic tool used to query DNS name servers and verify DNS record propagation:
\`\`\`bash
$ dig example.com NS
\`\`\`
It helps developers troubleshoot DNS misconfigurations, inspect time-to-live (TTL) counters, and query specific name servers directly.

## The DNS Resolution Hierarchy
1. **Client to DNS Recursor:** The browser sends the query to the resolver (e.g., your ISP or 1.1.1.1 / 8.8.8.8), which first checks its local cache.
2. **DNS Recursor to Root Server:** If uncached, the recursor queries one of the 13 logical root servers.
3. **Root Server to TLD Server:** The root server points the recursor to the Top-Level Domain (TLD) server handling the extension (\`.com\`, \`.org\`).
4. **TLD Server to Authoritative Name Server:** The TLD server provides the nameservers configured for that specific domain.
5. **Authoritative Name Server Response:** The authoritative server looks up its DNS zone file and returns the final IP address (A/AAAA record).
`,
    sections: [
      {
        title: "What is DNS (Domain Name System)",
        paragraphs: [
          "DNS is the phonebook of the internet. Humans access information using domain names, but in the background every web application runs on a server that has a unique public IP address. Because IP addresses are difficult for humans to remember, we use domain names that are intuitive and readable.",
          "DNS translates domain names into IP addresses. Rather than a single central database, DNS relies on a distributed hierarchy of servers, querying recursive servers, root servers, TLD servers, and authoritative servers.",
        ],
        callout: {
          title: "Resolution Pipeline Components",
          items: [
            "Recursive Resolvers (ISP or public DNS like 1.1.1.1 / 8.8.8.8)",
            "Root Name Servers (13 logical clusters worldwide)",
            "Top-Level Domain (TLD) Servers (.com, .org, .net, .io)",
            "Authoritative Name Servers (Cloudflare, AWS Route 53, Namecheap, etc.)",
          ],
        },
      },
      {
        title: "What is the dig command and when is it used",
        paragraphs: [
          "The dig command, short for Domain Information Groper, is a command-line tool used to query DNS servers. It retrieves detailed DNS records such as IP addresses (A/AAAA records), mail exchange servers (MX records), and name servers (NS records).",
        ],
        callout: {
          title: "Common Use Cases for dig",
          items: [
            "Troubleshooting DNS resolution and connectivity issues",
            "Verifying DNS record propagation after updates",
            "Diagnosing latency and network routing problems",
            "Querying specific DNS servers directly with @server",
            "Performing reverse DNS lookups (dig -x IP)",
          ],
        },
      },
      {
        title: "DNS Recursor (Recursive Resolver)",
        paragraphs: [
          "The DNS Recursor is the first layer a client queries. It acts as an intermediary between your device and the broader DNS hierarchy. It receives queries from client applications and checks whether the record is already cached locally from a previous request.",
          "If the record is not in cache, the recursor queries the DNS hierarchy starting at the root name servers, proceeding to the TLD servers, and finally reaching the authoritative name server. Once resolved, the recursor caches the IP address according to its TTL (Time To Live).",
        ],
        diagram: {
          src: "https://cdn.umbrella.marketops.umbrella.com/wp-content/uploads/2020/06/16092413/What-is-the-difference-between-Authoritative-and-Recursive-DNS-Nameservers_Cisco-Umbrella-blog_DNS-server-diagram.jpg",
          alt: "Authoritative vs Recursive DNS Nameservers Diagram",
          caption: "Authoritative vs Recursive DNS Nameservers Architecture",
        },
      },
      {
        title: "Understanding dig, NS Records, and Root Name Servers",
        paragraphs: [
          "Name Server (NS) records specify which servers are authoritative for a domain. When you run a dig query requesting NS records, you inspect who controls the domain zone.",
        ],
        codeBlock: {
          language: "bash",
          code: "$ dig example.com NS +short",
          filename: "Terminal",
        },
        callout: {
          title: "Key Takeaways",
          items: [
            "If no record type is specified, dig defaults to querying A records.",
            "The AUTHORITY SECTION contains the NS records.",
            "Use `dig +short example.com NS` for clean, scriptable output.",
          ],
        },
      },
      {
        title: "What are Root Name Servers",
        paragraphs: [
          "Root name servers are the first step when a query cannot be answered by cache. You can think of a root server like the master index in a library. There are 13 logical root server addresses (named a.root-servers.net through m.root-servers.net), backed by thousands of physical server instances across the globe using Anycast routing.",
        ],
        stats: [
          { val: "13", label: "Logical Servers" },
          { val: "1950+", label: "Physical Instances" },
          { val: "12", label: "Organizations" },
          { val: "ICANN", label: "Global Coordination" },
        ],
      },
      {
        title: "TLD Name Servers (Top-Level Domain)",
        paragraphs: [
          "TLD name servers manage the specific domain extensions such as .com, .org, .edu, and country codes like .in or .io. The root server directs the resolver to the relevant TLD server, which in turn returns the authoritative name servers for the requested domain.",
        ],
        steps: [
          {
            step: "01",
            title: "Client Query",
            details: [
              "The browser requests resolution for a domain like google.com.",
              "Resolver checks local cache.",
            ],
          },
          {
            step: "02",
            title: "Root Referral",
            details: [
              "Root server receives request for .com.",
              "Responds with IP referral to .com TLD servers.",
            ],
          },
          {
            step: "03",
            title: "TLD Lookup",
            details: [
              "TLD server identifies registered nameservers (e.g., ns1.google.com).",
              "Returns authoritative NS records to recursor.",
            ],
          },
          {
            step: "04",
            title: "Authoritative Answer",
            details: [
              "Authoritative nameserver returns the exact A record IP address.",
              "Recursor caches and delivers IP to client.",
            ],
          },
        ],
      },
      {
        title: "Authoritative Name Servers",
        paragraphs: [
          "The dig command querying NS records for a domain connects directly to authoritative name servers configured in the registrar zone.",
          "The authoritative nameserver is the ultimate authority and the last stop in the DNS lookup query. It returns the exact IP address (A / AAAA record) for the requested hostname back to the DNS Recursor.",
        ],
        codeBlock: {
          language: "bash",
          code: `; <<>> DiG 9.10.6 <<>> google.com NS
;; ANSWER SECTION:
google.com.    86400  IN  NS  ns1.google.com.
google.com.    86400  IN  NS  ns2.google.com.
google.com.    86400  IN  NS  ns3.google.com.
google.com.    86400  IN  NS  ns4.google.com.`,
          filename: "Authoritative Answer",
        },
      },
      {
        title: "Final DNS Resolution Cycle",
        paragraphs: [
          "The complete DNS lookup loop ensures every domain query resolves in mere milliseconds while offloading redundant traffic through multi-tier caching at the browser, operating system, router, and recursive resolver.",
        ],
        diagram: {
          src: "https://miro.medium.com/1%2A-kCFoSB3-pMwajK6LTJY6Q.jpeg",
          alt: "The Complete DNS Resolution Journey",
          caption: "End-to-End DNS Resolution Journey",
        },
        steps: [
          {
            step: "01",
            title: "Client → DNS Recursor",
            details: [
              "User enters a domain name in the browser.",
              "The browser sends the DNS query to the recursor (ISP or 1.1.1.1 / 8.8.8.8).",
              "The recursor first checks its local cache.",
              "If cached, the IP is returned immediately.",
              "If not cached, the recursor initiates the recursive resolution sequence.",
            ],
          },
          {
            step: "02",
            title: "DNS Recursor → Root Name Server",
            details: [
              "The recursor sends a query to one of the 13 logical root name servers.",
              "Root servers do not hold IP addresses for specific websites.",
              "They respond with a referral pointing to the appropriate TLD name server (e.g. .com).",
            ],
          },
          {
            step: "03",
            title: "DNS Recursor → TLD Name Server",
            details: [
              "The recursor queries the TLD name server for the target extension.",
              "The TLD server responds with the registered authoritative name servers for the domain.",
            ],
          },
          {
            step: "04",
            title: "DNS Recursor → Authoritative Name Server",
            details: [
              "The recursor queries the authoritative name server hosting the DNS zone file.",
              "The authoritative server looks up the record and returns the final IP address.",
              "The recursor caches the record according to its TTL and returns the IP address to the client.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "what-is-curl",
    slug: "what-is-curl",
    title: "What is cURL and How to Use It",
    description:
      "A beginner-friendly guide to cURL - the command-line tool for communicating with servers, testing APIs, and debugging requests directly from your terminal.",
    category: "Developer Tools",
    tags: ["api", "terminal", "development"],
    author: "Mayank R.",
    publishedAt: "2026-01-18",
    readTime: "6 min read",
    image:
      "https://accountgram-production.sfo2.cdn.digitaloceanspaces.com/nubelaco_ghost/2022/12/TLC_Using_cURL_In_5_Actual_Scenarios_Using_cURL.png",
    content: `
# What is cURL and How to Use It

cURL (Client URL) is one of the most fundamental and widely used command-line tools in modern software development. It enables developers to transfer data across servers using supported internet protocols such as HTTP, HTTPS, FTP, and SFTP.

Whether you are verifying API endpoints, debugging HTTP headers, inspecting server SSL certificates, or writing automated deployment scripts, cURL allows you to test network interactions directly from the terminal without graphical software.

## Why Programmers Use cURL
- **Fast:** Instant feedback without launching Postman or a browser.
- **Scriptable:** Easy to integrate into shell scripts, CI/CD pipelines, and Docker builds.
- **Transparent:** Prints raw HTTP headers, status codes, and body payloads.
- **Universal:** Pre-installed on macOS, Linux, and Windows 10/11.

## Basic Syntax
A simple GET request:
\`\`\`bash
$ curl https://api.github.com/users/Mayank-Radadiya
\`\`\`

## Sending JSON with POST
To send data to an API with POST, pass the HTTP method with \`-X\`, specify the \`Content-Type\` header with \`-H\`, and supply the payload with \`-d\`:
\`\`\`bash
$ curl -X POST \\
    -H "Content-Type: application/json" \\
    -d '{"name": "Mayank", "role": "Developer"}' \\
    https://api.example.com/users
\`\`\`

## Common Flags Reference
- \`-X, --request\`: Set the HTTP method (GET, POST, PUT, DELETE, PATCH).
- \`-H, --header\`: Pass custom HTTP request headers.
- \`-d, --data\`: Send HTTP POST request data payload.
- \`-i, --include\`: Include HTTP response headers in the output.
- \`-s, --silent\`: Silent mode; hides progress meter and error messages.
- \`-L, --location\`: Automatically follow HTTP 301/302 redirects.
`,
    sections: [
      {
        title: "What is cURL (in simple terms)",
        paragraphs: [
          "cURL stands for Client URL. It is a command-line utility and library (libcurl) designed for transferring data to and from a server using various network protocols.",
          "cURL supports almost every standard protocol including HTTP, HTTPS, FTP, SFTP, and LDAP. In practice, developers use cURL to send HTTP requests and inspect the raw response right in their terminal.",
        ],
        callout: {
          title: "Topics Covered in This Guide",
          items: [
            "Why software engineers rely on cURL every day",
            "Making your first GET and POST requests",
            "Understanding HTTP request and response Anatomy",
            "Passing custom headers, auth tokens, and JSON payloads",
            "Common beginner pitfalls and how to avoid them",
          ],
        },
      },
      {
        title: "Why programmers need cURL",
        paragraphs: [
          "Before cURL and similar utilities, testing a REST API required dedicated GUI tools or writing ad-hoc scripts. cURL allows developers to verify status codes, payloads, latency, and authentication headers instantly from the command line.",
        ],
        table: {
          headers: ["Testing Question", "How cURL Helps"],
          rows: [
            [
              "Is the API endpoint alive?",
              "Instant request with zero GUI overhead or startup lag",
            ],
            [
              "What headers does the server return?",
              "Inspect raw headers directly using the -i or -I flag",
            ],
            [
              "Does authentication work?",
              "Pass Bearer tokens easily with -H 'Authorization: Bearer ...'",
            ],
            [
              "Can this check be automated?",
              "Native compatibility with bash scripts, GitHub Actions, and cron",
            ],
          ],
        },
        diagram: {
          src: "https://accountgram-production.sfo2.cdn.digitaloceanspaces.com/nubelaco_ghost/2022/12/TLC_Using_cURL_In_5_Actual_Scenarios_Using_cURL.png",
          alt: "Using cURL In 5 Actual Scenarios",
          caption: "Using cURL In 5 Actual Scenarios",
        },
      },
      {
        title: "Making your first request using cURL",
        paragraphs: [
          "The simplest cURL invocation is an HTTP GET request. By default, cURL makes a GET request to the specified URL and streams the response body to standard output.",
        ],
        codeBlock: {
          language: "bash",
          code: "$ curl https://api.github.com/users/Mayank-Radadiya",
          filename: "Terminal",
        },
        callout: {
          title: "What happens during this command",
          items: [
            "cURL resolves the hostname via DNS",
            "Establishes a TLS/SSL connection with GitHub servers",
            "Sends an HTTP GET request to the endpoint",
            "Prints the JSON user profile response directly to standard output",
          ],
        },
      },
      {
        title: "Sending data with a POST request",
        paragraphs: [
          "When creating resources on an API, you send data with an HTTP POST request. You define the method using -X POST, specify the Content-Type header with -H, and provide the payload with -d.",
        ],
        codeBlock: {
          language: "bash",
          code: `curl -X POST \\
  -H "Content-Type: application/json" \\
  -d '{"name": "Mayank", "email": "mayank@example.com"}' \\
  https://api.example.com/users`,
          filename: "Terminal",
        },
        callout: {
          title: "Flag Breakdown",
          items: [
            "-X POST: Sets the HTTP request method to POST",
            "-H 'Content-Type: application/json': Informs the server the payload is JSON",
            "-d '{...}': Encodes the body payload string",
          ],
        },
      },
      {
        title: "Understanding Request and Response",
        paragraphs: [
          "Every network communication through cURL operates on the HTTP request-response lifecycle between the client and server.",
        ],
        cards: [
          {
            title: "Request",
            description:
              "Sent by the client to the server to ask for data or trigger an action.",
            items: [
              "Sent by client via terminal or code",
              "Contains HTTP method (GET, POST, etc.) and target URL",
              "May include request headers (auth, content-type)",
              "May include payload body data (JSON, form-encoded)",
            ],
          },
          {
            title: "Response",
            description:
              "Returned by the server back to the client after processing the request.",
            items: [
              "Sent by server with HTTP status code (200 OK, 404, 500)",
              "Contains response headers (content-type, caching, cookies)",
              "Returns payload data body or structured error response",
              "Streams directly to standard output or file in cURL",
            ],
          },
        ],
      },
      {
        title: "Using cURL to Talk to APIs",
        paragraphs: [
          "cURL is the de facto standard tool for communicating with REST, GraphQL, and webhook APIs. By specifying methods, custom headers, and payload data directly in shell commands, developers can inspect raw responses without relying on browser dev tools or bulky GUI suites.",
          "This transparent feedback loop makes cURL indispensable for fast debugging, continuous integration smoke tests, and automated provisioning scripts.",
        ],
        callout: {
          title: "Key Capabilities when Interacting with APIs",
          items: [
            "Send HTTP requests via any terminal or shell script",
            "Full support for GET, POST, PUT, PATCH, DELETE, OPTIONS, and HEAD",
            "Inject authorization tokens and custom HTTP headers effortlessly",
            "Direct visibility into raw response headers (-i) and status codes (-w '%{http_code}')",
          ],
        },
      },
      {
        title: "Common Mistakes Beginners Make with cURL",
        paragraphs: [
          "When starting with cURL, watch out for these common gotchas that lead to unexpected errors or misleading test results:",
        ],
        steps: [
          {
            step: "01",
            title: "Forgetting the protocol in the URL",
            details: [
              "Always include http:// or https:// at the beginning of the URL.",
              "Omitting the protocol can trigger protocol guess failures or unexpected connection errors.",
            ],
          },
          {
            step: "02",
            title: "Not quoting URLs with query parameters",
            details: [
              "URLs with & or ? characters must be wrapped in double quotes (e.g. \"https://api.example.com?page=1&limit=10\").",
              "Without quotes, your shell interprets & as a background process separator.",
            ],
          },
          {
            step: "03",
            title: "Not following HTTP redirects",
            details: [
              "Many APIs issue 301/302 redirects to HTTPS or canonical trailing slashes.",
              "Add the -L flag to ensure cURL automatically follows redirects to the target destination.",
            ],
          },
          {
            step: "04",
            title: "Using -X POST together with -d",
            details: [
              "The -d flag automatically implies a POST request in cURL.",
              "Explicitly overriding methods with -X during redirects can accidentally convert subsequent GET requests into POSTs.",
            ],
          },
        ],
      },
    ],
  },
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return BLOG_POSTS.find((post) => post.slug === slug);
};

export const getAllBlogTags = (): { name: string; count: number }[] => {
  const counts: Record<string, number> = {};
  BLOG_POSTS.forEach((post) => {
    post.tags.forEach((tag) => {
      counts[tag] = (counts[tag] || 0) + 1;
    });
  });

  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
};
