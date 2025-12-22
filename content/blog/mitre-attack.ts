import { BlogPost } from "@/types/blog"

export const mitreAttack: BlogPost = {
    title: "mitre att&ck isn't that scary",
    date: "nov 2024",
    description: "just a really good organized list of how stuff gets hacked. makes incident response less chaotic.",
    content: [
        {
            type: "text",
            content:
                "when i first heard about mitre att&ck, i thought it was some complicated certification thing. turns out it's just a really well-organized wiki of attack techniques.",
        },
        {
            type: "text",
            content:
                "every tactic has techniques. every technique has procedures. it's like a recipe book for hackers, but we use it to defend.",
        },
        {
            type: "heading",
            content: "mapping an attack",
        },
        {
            type: "list",
            items: [
                "initial access → t1078 (valid accounts)",
                "execution → t1059 (command interpreter)",
                "persistence → t1053 (scheduled task)",
                "privilege escalation → t1068 (exploitation for privilege escalation)",
                "lateral movement → t1021 (remote services)",
            ],
        },
        {
            type: "text",
            content:
                "when something weird happens in your logs, instead of panicking, you check: does this match t1078 (valid accounts)? t1059 (command and scripting interpreter)? suddenly you have context.",
        },
        {
            type: "text",
            content:
                "it makes writing detection rules way easier. instead of guessing what to look for, you literally have a catalog of 'if you see X, it might be Y attack technique.'",
        },
        {
            type: "heading",
            content: "example detection rule",
        },
        {
            type: "code",
            lang: "yaml",
            content: `# detect suspicious powershell execution (t1059.001)\ndetection:\n  selection:\n    EventID: 4688\n    ProcessName: '*\\powershell.exe'\n    CommandLine: '*-enc*'\n  condition: selection`,
        },
        {
            type: "text",
            content:
                "plus, when you're doing incident response and you document stuff with mitre ids, everyone knows exactly what you mean. no more 'that lateral movement thingy' in reports.",
        },
        {
            type: "text",
            content:
                "it's not something you memorize. it's something you reference constantly. like google for threat hunting.",
        },
    ],
}
