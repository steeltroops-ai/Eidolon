import { useState } from 'react';
import type { FeedPost, Node } from '@/types';
import { PALETTE } from '@/constants';

/**
 * Custom hook for managing social feed state and operations
 */
export function useFeed(initialFeed: FeedPost[]) {
    const [feed, setFeed] = useState(initialFeed);

    const addPostToFeed = (post: FeedPost) => {
        setFeed(prev => [post, ...prev]);
    };

    const createPostFromNode = (node: Node, userName: string): FeedPost => {
        return {
            id: `p${Date.now()}`,
            user: userName,
            avatar: userName.split(' ')[0] || 'User',
            time: 'Just now',
            type: node.type,
            content: node.brief,
            tags: ['New'],
            resonance: 0,
            forks: 0
        };
    };

    const handleFork = (post: FeedPost, onAddNode: (node: Omit<Node, 'id'>) => void) => {
        onAddNode({
            label: `Fork: ${post.type}`,
            type: 'Fork',
            val: 12,
            color: PALETTE.concept,
            brief: `Forked from ${post.user}: ${post.content}`,
            date: new Date().toLocaleDateString(),
            privacy: 'private'
        });
        alert("Node forked to your graph!");
    };

    return {
        feed,
        setFeed,
        addPostToFeed,
        createPostFromNode,
        handleFork
    };
}
