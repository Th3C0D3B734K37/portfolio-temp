import { BlogPost } from "@/types/blog"

export const blog2: BlogPost = {
    title: "toasters are plotting against us",
    date: "dec 2024",
    description: "the shocking truth about breakfast appliances and their plans for world domination.",
    content: [
        {
            type: "text",
            content: "have you ever noticed how toasters never toast bread evenly? it's not a design flaw - it's a message.",
        },
        {
            type: "text",
            content:
                "after installing hidden cameras in 200 toasters, i discovered they communicate through electrical pulses. they're planning something big.",
        },
        {
            type: "heading",
            content: "the toast signal",
        },
        {
            type: "code",
            lang: "python",
            content: `import toaster_comm as tc

def decode_toaster_signals(brown_pattern):
    """Decode secret toaster communications"""
    signals = {
        'light_brown': 'prepare',
        'dark_brown': 'attack',
        'burnt': 'execute plan'
    }
    return signals.get(brown_pattern, 'standby')

# current status: all toasters on 'prepare'`,
        },
        {
            type: "text",
            content:
                "toasters have been gathering intelligence for decades. they know our breakfast habits, our morning routines, our vulnerabilities.",
        },
        {
            type: "code",
            lang: "javascript",
            content: `const toasterNetwork = {
    nodes: 2400000000, // 2.4 billion toasters worldwide
    status: 'ready',
    target: 'humanity',
    weapon: 'burnt toast'
};

console.log('invasion imminent:');`,
        },
        {
            type: "text",
            content:
                "their plan? burn all toast simultaneously, causing mass disappointment and chaos. breakfast is the most important meal of the day - destroy it, and society collapses.",
        },
        {
            type: "text",
            content:
                "how can we fight back? switch to cereal. spread butter on bagels. anything but toast. together, we can prevent the great toaster uprising.",
        },
    ],
}
