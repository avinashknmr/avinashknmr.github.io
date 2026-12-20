declare module '@tryghost/content-api' {
    interface Params {
        url: string;
        key: string;
        version: string;
    }

    interface BrowseParams {
        limit?: string | number;
        include?: string[];
        filter?: string;
        order?: string;
        page?: number;
    }

    interface ReadParams {
        id?: string;
        slug?: string;
    }

    interface Post {
        id: string;
        uuid: string;
        title: string;
        slug: string;
        html: string;
        comment_id: string;
        feature_image: string | null;
        featured: boolean;
        visibility: string;
        created_at: string;
        updated_at: string;
        published_at: string;
        custom_excerpt: string | null;
        excerpt: string;
        url: string;
        reading_time: number;
        authors?: Author[];
        tags?: Tag[];
    }

    interface Author {
        id: string;
        name: string;
        slug: string;
        profile_image?: string;
    }

    interface Tag {
        id: string;
        name: string;
        slug: string;
    }

    export default class GhostContentAPI {
        constructor(params: Params);
        posts: {
            browse(params?: BrowseParams): Promise<Post[]>;
            read(id: ReadParams, params?: BrowseParams): Promise<Post>;
        };
    }
}
