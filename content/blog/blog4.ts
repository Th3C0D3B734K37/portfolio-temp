import { BlogPost } from "@/types/blog"

export const blog4: BlogPost = {
    title: "chairs are slowly stealing our height",
    date: "nov 2024",
    description: "the silent conspiracy making humanity shorter, one sitting session at a time.",
    content: [
        {
            type: "text",
            content: "have you noticed people are getting shorter? it's not evolution - it's chairs. they're compressing our spines when we're not looking.",
        },
        {
            type: "text",
            content:
                "i measured 100 people before and after work. the average height loss? 2.3 inches. chairs are the silent height thieves.",
        },
        {
            type: "heading",
            content: "the compression algorithm",
        },
        {
            type: "code",
            lang: "python",
            content: `import chair_physics as cp

def calculate_height_loss(sitting_hours, chair_type):
    """Calculate how much height a chair steals"""
    compression_rate = {
        'office_chair': 0.12,  # inches per hour
        'dining_chair': 0.08,
        'recliner': 0.15  # most dangerous!
    }
    return sitting_hours * compression_rate.get(chair_type, 0.1)

# 8 hours office work = 0.96 inches stolen!`,
        },
        {
            type: "text",
            content:
                "chairs have tiny mechanisms that apply micro-pressure to vertebrae. over years, this adds up to significant height reduction.",
        },
        {
            type: "code",
            lang: "javascript",
            content: `const heightConspiracy = {
    method: 'gradual spinal compression',
    timeline: '20-30 years',
    result: 'humanity becomes pocket-sized',
    beneficiaries: 'furniture manufacturers selling shorter beds'
};

console.log('height theft in progress:');`,
        },
        {
            type: "text",
            content:
                "why would chairs do this? to create a market for shorter furniture. it's a long-term business strategy by the chair industrial complex.",
        },
        {
            type: "text",
            content:
                "the solution? stand more. sleep standing up. develop anti-gravity boots. fight the height-stealing chairs before we all become hobbits!",
        },
    ],
}
