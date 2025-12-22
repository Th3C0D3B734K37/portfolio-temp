import { BlogPost } from "@/types/blog"

export const homeSocLab: BlogPost = {
    title: "setting up a home soc lab",
    date: "dec 2024",
    description: "splunk + wazuh + virtualbox. watching fake attacks happen in real time.",
    content: [
        {
            type: "text",
            content: "so i wanted to see what real attacks look like without getting fired or arrested. the answer? build a home lab.",
        },
        {
            type: "text",
            content:
                "grabbed virtualbox (free), spun up a few ubuntu vms, and got splunk + wazuh running. splunk for the pretty dashboards, wazuh for the actual detection.",
        },
        {
            type: "heading",
            content: "the setup",
        },
        {
            type: "terminal",
            content: `$ sudo apt update && sudo apt install -y docker.io\n$ docker run -d -p 8000:8000 splunkenterprise\n$ curl -s https://packages.wazuh.com/key/GPG-KEY-WAZUH | apt-key add -`,
        },
        {
            type: "text",
            content:
                "the setup is honestly simple once you get past the initial 'why isn't this working' phase. you install agents on your victim machines, point them to your siem, and start generating fake traffic.",
        },
        {
            type: "text",
            content:
                "i use kali linux to throw attacks at my vulnerable vms. sqlmap for injection attempts, metasploit for exploitation, nmap for recon. watching those alerts light up in real-time is wild.",
        },
        {
            type: "heading",
            content: "example nmap scan",
        },
        {
            type: "code",
            lang: "bash",
            content: `nmap -sS -sV -O -p- --script vuln 192.168.1.100\n# this throws a bunch of alerts in splunk\n# you can watch the reconnaissance phase unfold`,
        },
        {
            type: "text",
            content:
                "best part? you can break stuff and learn without consequences. accidentally locked yourself out? just revert the snapshot. want to see what ransomware looks like in action? go for it (in the lab only, obviously).",
        },
        {
            type: "text",
            content:
                "it's basically a playground where you can be the attacker and the defender. you learn both sides, which makes you way better at spotting the real stuff.",
        },
    ],
}
