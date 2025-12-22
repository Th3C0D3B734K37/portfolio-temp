import { BlogPost } from "@/types/blog"

export const unixYesCommand: BlogPost = {
    title: "yes: the dumbest unix command that teaches you everything",
    date: "dec 2024",
    description: "prints 'y' forever. sounds useless. actually reveals how pipes, syscalls, and unix internals work.",
    content: [
        {
            type: "text",
            content:
                "there's a unix command called `yes`. it prints 'y' forever. that's it. sounds useless, right? like someone's idea of a joke that made it into production unix in the 70s and nobody bothered to remove it.",
        },
        {
            type: "terminal",
            content: `$ yes\ny\ny\ny\ny\ny\n... (continues until you ctrl+c)`,
        },
        {
            type: "text",
            content:
                "except it's not useless. it's actually one of the most interesting commands to study if you want to understand how unix actually works under the hood. it's simple enough to understand in 30 seconds but deep enough to teach you about kernel internals, pipe mechanics, and why performance engineering is weird.",
        },
        {
            type: "heading",
            content: "why does yes even exist?",
        },
        {
            type: "text",
            content:
                "back in the early unix days, programs loved asking you yes/no questions. want to delete this file? y. want to overwrite? y. want to continue? y. it got annoying fast.",
        },
        {
            type: "text",
            content:
                "so someone made `yes` to automatically answer 'y' to everything. pipe it into an interactive command and you've got instant automation:",
        },
        {
            type: "terminal",
            content: `$ yes | rm -i *.txt\n# automatically answers 'y' to every prompt`,
        },
        {
            type: "text",
            content:
                "modern unix commands have flags like `--force` or `--yes`, but back then? you needed a whole program just to spam 'y' into stdin.",
        },
        {
            type: "heading",
            content: "the naive implementation",
        },
        {
            type: "text",
            content: "if you were asked to write yes, you'd probably do this:",
        },
        {
            type: "code",
            lang: "c",
            content: `int main() {\n    while (1) {\n        printf("y\\n");\n    }\n    return 0;\n}`,
        },
        {
            type: "text",
            content:
                "four lines. done. ship it. except this is slow as hell. why? because printf() is a syscall-heavy function that talks to the kernel constantly.",
        },
        {
            type: "text",
            content:
                "every call to printf flushes to stdout, which triggers a write() syscall. syscalls aren't free. they context-switch from userspace to kernelspace, do work, then switch back. if you're doing that millions of times per second, you're wasting CPU.",
        },
        {
            type: "heading",
            content: "enter buffering",
        },
        {
            type: "text",
            content:
                "the actual unix yes doesn't do that. it buffers output. instead of writing 'y\\n' one at a time, it fills a buffer with thousands of 'y\\n' strings, then writes the whole buffer at once:",
        },
        {
            type: "code",
            lang: "c",
            content: `#define BUFFER_SIZE 8192\nchar buffer[BUFFER_SIZE];\n\nint main() {\n    // pre-fill buffer with "y\\n" repeated\n    for (int i = 0; i < BUFFER_SIZE; i += 2) {\n        buffer[i] = 'y';\n        buffer[i + 1] = '\\n';\n    }\n    \n    while (1) {\n        write(STDOUT_FILENO, buffer, BUFFER_SIZE);\n    }\n    return 0;\n}`,
        },
        {
            type: "text",
            content:
                "now instead of millions of syscalls, you've got way fewer. each write() syscall sends 8KB at a time. this is orders of magnitude faster.",
        },
        {
            type: "heading",
            content: "how fast can it actually go?",
        },
        {
            type: "text",
            content: "stupidly fast. you can measure it with `pv` (pipe viewer):",
        },
        {
            type: "terminal",
            content: `$ yes | pv > /dev/null\n[2.1GB/s]`,
        },
        {
            type: "text",
            content:
                "that's gigabytes per second. on some systems, properly tuned, yes can hit memory bandwidth speeds (10-20 GB/s). for a program that just prints text.",
        },
        {
            type: "text",
            content:
                "why so fast? because at this point you're not bottlenecked by the program logic. you're bottlenecked by how fast the kernel can move memory around. it's a memory bandwidth benchmark disguised as a text generator.",
        },
        {
            type: "heading",
            content: "pipes and backpressure",
        },
        {
            type: "text",
            content:
                "here's where it gets interesting. pipes have a fixed buffer size (usually 64KB on linux). when you run `yes | head`, yes tries to flood the pipe, but head only reads 10 lines then exits.",
        },
        {
            type: "text",
            content:
                "what happens to yes? it blocks. the write() syscall doesn't return because the pipe buffer is full and nobody's reading from it. this is backpressure. the kernel scheduler suspends yes until there's space.",
        },
        {
            type: "terminal",
            content: `$ yes | head -n 5\ny\ny\ny\ny\ny\n# yes gets SIGPIPE and dies`,
        },
        {
            type: "text",
            content:
                "when head exits, the read end of the pipe closes. the next write() from yes fails with EPIPE, and the kernel sends SIGPIPE, killing yes. this is unix signaling in action.",
        },
        {
            type: "heading",
            content: "security implications (yes, really)",
        },
        {
            type: "text",
            content: "yes is used in fuzzing. security researchers use it to stress-test programs that read from stdin:",
        },
        {
            type: "terminal",
            content: `$ yes "AAAAA..." | ./vulnerable_program\n# flood the input with garbage, see what breaks`,
        },
        {
            type: "text",
            content:
                "it's also used to test kernel pipe handling. buffer overflows, race conditions, denial of service bugs. if your kernel can't handle `yes | program` gracefully, you've got problems.",
        },
        {
            type: "text",
            content:
                "there have been real bugs found this way. old kernels had issues with pipe buffer management under heavy load. yes was the canary.",
        },
        {
            type: "heading",
            content: "the fork bomb connection",
        },
        {
            type: "text",
            content: "you know the classic fork bomb?",
        },
        {
            type: "terminal",
            content: `$ :(){ :|:& };:\n# forks recursively until system crash`,
        },
        {
            type: "text",
            content:
                "it works because it spawns processes connected by pipes. the processes try to write to each other, filling buffers, creating backpressure, spawning more processes. it's a pipe-based denial of service.",
        },
        {
            type: "text",
            content:
                "yes doesn't fork, but it demonstrates the same pipe mechanics. unlimited output meeting limited resources. it's resource exhaustion at a fundamental level.",
        },
        {
            type: "heading",
            content: "why this matters",
        },
        {
            type: "text",
            content: "yes teaches you:",
        },
        {
            type: "list",
            items: [
                "syscalls are expensive, batching is good",
                "pipes are finite buffers with backpressure mechanics",
                "performance optimization isn't always about algorithms",
                "signals like SIGPIPE are how unix handles errors",
                "simple tools composing together is the unix philosophy",
            ],
        },
        {
            type: "text",
            content:
                "it's the perfect teaching tool. small enough to understand completely. deep enough to demonstrate kernel concepts. practical enough to actually use.",
        },
        {
            type: "text",
            content:
                "you can read the entire source code of yes in 30 seconds. but to understand why it works the way it does, you need to understand buffering, syscalls, pipes, signals, schedulers, and memory bandwidth.",
        },
        {
            type: "heading",
            content: "try it yourself",
        },
        {
            type: "text",
            content: "go experiment:",
        },
        {
            type: "terminal",
            content: `$ yes | pv > /dev/null  # measure throughput\n$ yes | head -n 1000000 | wc -l  # see buffering in action\n$ strace yes | head  # watch the syscalls happen\n$ time yes | head -n 10000000 > /dev/null  # benchmark it`,
        },
        {
            type: "text",
            content:
                "you'll see write() calls, SIGPIPE signals, blocked IO, and memory copy operations. all from a command that just prints 'y'.",
        },
        {
            type: "text",
            content:
                "that's the genius of unix. the simplest tools reveal the deepest truths about how the system works. yes looks dumb. but it's actually a masterclass.",
        },
    ],
}
