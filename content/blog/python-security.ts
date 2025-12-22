import { BlogPost } from "@/types/blog"

export const pythonSecurity: BlogPost = {
    title: "why i like python for security",
    date: "oct 2024",
    description: "quick scripts to parse logs, automate boring tasks, and make sense of api responses.",
    content: [
        {
            type: "text",
            content: "python isn't the fastest language, but for security work? it's perfect.",
        },
        {
            type: "text",
            content:
                "i use it for quick scripts to parse logs. splunk is cool but sometimes you just need grep + python to filter through millions of lines and pull out the weird stuff.",
        },
        {
            type: "heading",
            content: "quick log parser",
        },
        {
            type: "code",
            lang: "python",
            content: `import re\nfrom collections import Counter\n\n# parse auth logs for failed login attempts\nwith open('/var/log/auth.log') as f:\n    failed = [line for line in f if 'Failed password' in line]\n    ips = [re.search(r'\\d+\\.\\d+\\.\\d+\\.\\d+', line).group() \n           for line in failed]\n    \n# find top offenders\nprint(Counter(ips).most_common(10))`,
        },
        {
            type: "text",
            content:
                "apis love python. whether it's pulling data from virustotal, automating tasks in your siem, or querying threat intel feeds, the requests library makes it ridiculously easy.",
        },
        {
            type: "code",
            lang: "python",
            content: `import requests\n\n# check ip reputation\nip = "192.168.1.100"\nresponse = requests.get(\n    f"https://api.abuseipdb.com/api/v2/check",\n    params={"ipAddress": ip},\n    headers={"Key": API_KEY}\n)\nprint(response.json()['data']['abuseConfidenceScore'])`,
        },
        {
            type: "text",
            content:
                "automation is where it shines. need to check 500 ips against abuse databases? write a script. want to generate reports from your security tools? python + pandas. done.",
        },
        {
            type: "text",
            content:
                "and for learning? you can test exploits, build your own security tools, or even mess with malware samples (safely) to see how they work. the barrier to entry is low.",
        },
        {
            type: "text",
            content:
                "sure, go and rust are faster. but when you're trying to solve a problem at 2am and need something working now, python is right there.",
        },
    ],
}
