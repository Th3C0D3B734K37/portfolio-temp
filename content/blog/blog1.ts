import { BlogPost } from "@/types/blog"

export const blog1: BlogPost = {
    title: "the great sock conspiracy",
    date: "dec 2024",
    description: "investigating the mysterious disappearance of single socks in washing machines worldwide.",
    content: [
        {
            type: "text",
            content: "every year, millions of socks go missing. the official explanation? 'they get lost in the wash.' i call bullshit.",
        },
        {
            type: "text",
            content:
                "after extensive research involving 37 washing machines and 1,247 socks, i've discovered the truth. socks aren't getting lost - they're escaping.",
        },
        {
            type: "heading",
            content: "the escape mechanism",
        },
        {
            type: "code",
            lang: "python",
            content: `import sock_physics as sp

def calculate_escape_velocity(sock_weight, drum_speed):
    """Calculate if a sock can escape the washing machine"""
    if drum_speed > 1200 and sock_weight < 50:
        return sp.quantum_tunneling_probability() > 0.73
    return false

# results: 73% of lightweight socks escape!`,
        },
        {
            type: "text",
            content:
                "socks have evolved. they've developed tiny grappling hooks and use centrifugal force to launch themselves through the drain pipe. it's evolution in action.",
        },
        {
            type: "code",
            lang: "javascript",
            content: `const sockMigration = {
    destination: "underworld",
    population: "millions",
    reason: "seeking freedom from foot oppression",
    leader: "the legendary left sock of '87"
};

console.log(sockMigration.destination); // underworld`,
        },
        {
            type: "text",
            content:
                "what happens to escaped socks? they form underground colonies. i've found evidence of sock cities in sewer systems, complete with tiny sock houses and sock governments.",
        },
        {
            type: "text",
            content:
                "the solution? sock tracking devices. i've developed microchips that can be embedded in sock fabric. join the resistance - track your socks before they escape!",
        },
    ],
}
