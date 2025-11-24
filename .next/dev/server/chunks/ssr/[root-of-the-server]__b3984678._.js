module.exports = [
"[project]/Desktop/instagram-stories/src/components/StoriesList.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StoriesList
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$instagram$2d$stories$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/instagram-stories/node_modules/next/link.js [ssr] (ecmascript)");
"use client";
;
;
function StoriesList({ storyGroups }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "bg-white border-b border-gray-200 py-4 px-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "flex gap-4 overflow-x-auto pb-2 stories-container",
            children: storyGroups.map((group)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$instagram$2d$stories$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                    href: `/stories/${group.user.id}`,
                    className: "flex flex-col items-center gap-2 flex-shrink-0 group",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: `relative w-16 h-16 rounded-full p-0.5 transition-all ${group.hasViewed ? "bg-gradient-to-r from-gray-200 to-gray-300" : "bg-gradient-to-tr from-yellow-400 via-pink-500 to-red-500"}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                    src: group.user.avatar,
                                    alt: group.user.name,
                                    className: "w-full h-full rounded-full border-2 border-white object-cover"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/instagram-stories/src/components/StoriesList.tsx",
                                    lineNumber: 27,
                                    columnNumber: 15
                                }, this),
                                group.unviewedCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "absolute bottom-0 right-0 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold border border-white",
                                    children: group.unviewedCount
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/instagram-stories/src/components/StoriesList.tsx",
                                    lineNumber: 33,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/instagram-stories/src/components/StoriesList.tsx",
                            lineNumber: 20,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "text-xs text-center font-medium truncate w-16 group-hover:underline",
                            children: group.user.name.split(" ")[0]
                        }, void 0, false, {
                            fileName: "[project]/Desktop/instagram-stories/src/components/StoriesList.tsx",
                            lineNumber: 38,
                            columnNumber: 13
                        }, this)
                    ]
                }, group.user.id, true, {
                    fileName: "[project]/Desktop/instagram-stories/src/components/StoriesList.tsx",
                    lineNumber: 15,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/Desktop/instagram-stories/src/components/StoriesList.tsx",
            lineNumber: 13,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/instagram-stories/src/components/StoriesList.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/instagram-stories/src/data/stories.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getStories",
    ()=>getStories,
    "getStoryById",
    ()=>getStoryById,
    "getStoryGroups",
    ()=>getStoryGroups,
    "getUserById",
    ()=>getUserById
]);
// Hardcoded users
const users = {
    user1: {
        id: "user1",
        username: "sarah.miller",
        name: "Sarah Miller",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
    },
    user2: {
        id: "user2",
        username: "alex.chen",
        name: "Alex Chen",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    user3: {
        id: "user3",
        username: "jordan.williams",
        name: "Jordan Williams",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
    },
    user4: {
        id: "user4",
        username: "emma.davis",
        name: "Emma Davis",
        avatar: "https://images.unsplash.com/photo-1516430520330-7e8a5c3971d7?w=400&h=400&fit=crop"
    }
};
// Hardcoded stories
const stories = [
    {
        id: "story1",
        userId: "user1",
        user: users.user1,
        type: "image",
        media: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=900&fit=crop",
        caption: "Beautiful mountain view!",
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() + 22 * 60 * 60 * 1000).toISOString(),
        viewCount: 342,
        viewedBy: [
            "user2",
            "user3"
        ]
    },
    {
        id: "story2",
        userId: "user1",
        user: users.user1,
        type: "image",
        media: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500&h=900&fit=crop",
        caption: "Sunset vibes",
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() + 23 * 60 * 60 * 1000).toISOString(),
        viewCount: 128,
        viewedBy: [
            "user2"
        ]
    },
    {
        id: "story3",
        userId: "user2",
        user: users.user2,
        type: "image",
        media: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&h=900&fit=crop",
        caption: "Morning coffee",
        createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() + 21 * 60 * 60 * 1000).toISOString(),
        viewCount: 256,
        viewedBy: [
            "user1",
            "user3",
            "user4"
        ]
    },
    {
        id: "story4",
        userId: "user2",
        user: users.user2,
        type: "image",
        media: "https://images.unsplash.com/photo-1495749971669-3d71bcdd2560?w=500&h=900&fit=crop",
        caption: "Gym session",
        createdAt: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() + 21.5 * 60 * 60 * 1000).toISOString(),
        viewCount: 178,
        viewedBy: [
            "user1"
        ]
    },
    {
        id: "story5",
        userId: "user3",
        user: users.user3,
        type: "image",
        media: "https://images.unsplash.com/photo-1495954484750-af469f1357be?w=500&h=900&fit=crop",
        caption: "City lights",
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() + 20 * 60 * 60 * 1000).toISOString(),
        viewCount: 423,
        viewedBy: [
            "user1",
            "user2"
        ]
    },
    {
        id: "story6",
        userId: "user4",
        user: users.user4,
        type: "image",
        media: "https://images.unsplash.com/photo-1502945150912-b8fdf2c39576?w=500&h=900&fit=crop",
        caption: "Beach day!",
        createdAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() + 22.5 * 60 * 60 * 1000).toISOString(),
        viewCount: 567,
        viewedBy: [
            "user1",
            "user2",
            "user3"
        ]
    }
];
function getStories() {
    return stories;
}
function getStoryGroups() {
    const grouped = new Map();
    stories.forEach((story)=>{
        if (!grouped.has(story.userId)) {
            grouped.set(story.userId, []);
        }
        grouped.get(story.userId).push(story);
    });
    return Array.from(grouped.entries()).map(([userId, userStories])=>({
            user: users[userId],
            stories: userStories,
            hasViewed: userStories.some((s)=>s.viewedBy.includes("currentUser")),
            unviewedCount: userStories.filter((s)=>!s.viewedBy.includes("currentUser")).length
        }));
}
function getUserById(userId) {
    return users[userId];
}
function getStoryById(storyId) {
    return stories.find((s)=>s.id === storyId);
}
}),
"[project]/Desktop/instagram-stories/src/pages/index.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home,
    "getStaticProps",
    ()=>getStaticProps
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$instagram$2d$stories$2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/instagram-stories/node_modules/next/head.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$instagram$2d$stories$2f$src$2f$components$2f$StoriesList$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/instagram-stories/src/components/StoriesList.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$instagram$2d$stories$2f$src$2f$data$2f$stories$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/instagram-stories/src/data/stories.ts [ssr] (ecmascript)");
;
;
;
;
function Home({ storyGroups }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$instagram$2d$stories$2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("title", {
                        children: "Instagram Stories - Share Your Moments"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        name: "description",
                        content: "View and share stories from your favorite users. Experience Instagram-like story viewing with progress tracking and viewer information."
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        name: "viewport",
                        content: "width=device-width, initial-scale=1"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        property: "og:type",
                        content: "website"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        property: "og:title",
                        content: "Instagram Stories"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        property: "og:description",
                        content: "View and share stories from your favorite users"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        property: "og:image",
                        content: "https://images.unsplash.com/photo-1502945150912-b8fdf2c39576?w=1200&h=630&fit=crop"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        property: "og:url",
                        content: "https://instagram-stories.example.com"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        name: "twitter:card",
                        content: "summary_large_image"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        name: "twitter:title",
                        content: "Instagram Stories"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        name: "twitter:description",
                        content: "View and share stories from your favorite users"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "min-h-screen bg-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "sticky top-0 bg-white border-b border-gray-200 py-3 px-4 z-40",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                            className: "text-2xl font-bold",
                            children: "Instagram"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                            lineNumber: 43,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$instagram$2d$stories$2f$src$2f$components$2f$StoriesList$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        storyGroups: storyGroups
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "max-w-2xl mx-auto py-8 px-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "text-center text-gray-500",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "text-lg",
                                children: "Tap on a story to view it"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                                lineNumber: 52,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                            lineNumber: 51,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/instagram-stories/src/pages/index.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
const getStaticProps = async ()=>{
    const storyGroups = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$instagram$2d$stories$2f$src$2f$data$2f$stories$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getStoryGroups"])();
    return {
        props: {
            storyGroups
        },
        revalidate: 60
    };
};
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b3984678._.js.map