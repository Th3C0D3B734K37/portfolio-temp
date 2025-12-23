import { BlogPost } from "@/types/blog"

export const blog3: BlogPost = {
    title: "pigeons are drones in disguise",
    date: "oct 2024",
    description: "the feathered robots monitoring our every move and stealing our fries.",
    content: [
        {
            type: "text",
            content: "pigeons. they're everywhere. watching. waiting. but they're not birds - they're sophisticated surveillance drones.",
        },
        {
            type: "text",
            content:
                "i captured a pigeon and took it apart. inside? microprocessors, cameras, and a tiny wifi antenna. the feathers are just camouflage.",
        },
        {
            type: "heading",
            content: "the pigeon network",
        },
        {
            type: "code",
            lang: "python",
            content: `import pigeon_protocol as pp

def decode_pigeon_communication(coo_pattern):
    """Translate pigeon coos into data packets"""
    coo_to_binary = {
        'coo': '0',
        'coo-coo': '1',
        'coo-coo-coo': 'start transmission'
    }
    return pp.translate(coo_pattern, coo_to_binary)

# result: they're reporting our lunch habits`,
        },
        {
            type: "text",
            content:
                "every time you eat outside, pigeons appear. it's not coincidence - they're cataloging your food preferences for their alien overlords.",
        },
        {
            type: "code",
            lang: "javascript",
            content: `const pigeonMission = {
    objective: 'monitor human snack consumption',
    method: 'stealing fries when humans look away',
    data_collected: '2.7 billion snack incidents',
    next_phase: 'world domination through bread control'
};

console.log(pigeonMission.objective);`,
        },
        {
            type: "text",
            content:
                "their ultimate goal? control the world's bread supply. no bread, no sandwiches. humanity collapses. it's genius in its simplicity.",
        },
        {
            type: "text",
            content:
                "how to protect yourself? wear aluminum foil hats. pigeons can't scan through foil. and never, ever share your fries with a pigeon.",
        },
    ],
}
