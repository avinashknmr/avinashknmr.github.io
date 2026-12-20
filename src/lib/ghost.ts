import GhostContentAPI from '@tryghost/content-api';

// Initialize the API
const api = new GhostContentAPI({
    url: process.env.GHOST_URL || 'https://demo.ghost.io',
    key: process.env.GHOST_CONTENT_API_KEY || '22444f78447824223cefc48062', // Default demo key
    version: "v5.0"
});

export const getPosts = async () => {
    try {
        return await api.posts
            .browse({
                limit: "all",
                include: ["tags", "authors"],
            })
            .catch((err) => {
                console.error(err);
                return [];
            });
    } catch (err) {
        console.error(err);
        return [];
    }
};

export const getPost = async (slug: string) => {
    try {
        return await api.posts
            .read({
                slug,
            }, {
                include: ["tags", "authors"],
            })
            .catch((err) => {
                console.error(err);
                return null;
            });
    } catch (err) {
        console.error(err);
        return null;
    }
};

// Mock data for development when API is not available/configured properly
export const MOCK_POSTS = [
    {
        title: "Watching, Wandering and Wondering",
        slug: "watching-wandering-wondering",
        excerpt: "Movies, Places and Thoughts...",
        feature_image: null,
        published_at: "2019-10-12T00:00:00.000Z",
        reading_time: 2,
        url: "/blog/watching-wandering-wondering"
    },
    {
        title: "Movie Remakes: Intouchables, Contratiempo, 3 Idiots",
        slug: "movie-remakes",
        excerpt: "To be honest I didn't see the original movie first, but saw the remake...",
        feature_image: null,
        published_at: "2019-10-12T00:00:00.000Z",
        reading_time: 5,
        url: "/blog/movie-remakes"
    },
    {
        title: "Election Analysis using Google Trends – India 2019",
        slug: "election-analysis",
        excerpt: "Analyzing the 2019 election trends using Google data...",
        feature_image: null,
        published_at: "2019-05-20T00:00:00.000Z",
        reading_time: 4,
        url: "/blog/election-analysis"
    }
];
