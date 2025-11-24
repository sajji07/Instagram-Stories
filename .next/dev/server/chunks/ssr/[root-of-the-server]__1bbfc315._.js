module.exports = [
"[project]/src/hooks/useViewTracking.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useViewTracking",
    ()=>useViewTracking
]);
function useViewTracking() {
    const STORAGE_KEY = "story_views";
    const markAsViewed = (storyId, userId)=>{
        if ("TURBOPACK compile-time truthy", 1) return;
        //TURBOPACK unreachable
        ;
        const views = undefined;
    };
    const hasViewed = (storyId, userId)=>{
        if ("TURBOPACK compile-time truthy", 1) return false;
        //TURBOPACK unreachable
        ;
        const views = undefined;
    };
    const getViewers = (storyId)=>{
        if ("TURBOPACK compile-time truthy", 1) return [];
        //TURBOPACK unreachable
        ;
        const views = undefined;
    };
    return {
        markAsViewed,
        hasViewed,
        getViewers
    };
}
}),
"[project]/src/components/StoryViewer.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StoryViewer
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useViewTracking$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useViewTracking.ts [ssr] (ecmascript)");
"use client";
;
;
;
function StoryViewer({ story, duration = 5, onNext, onPrevious }) {
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(0);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const { markAsViewed } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useViewTracking$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useViewTracking"])();
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        markAsViewed(story.id, "currentUser");
    }, [
        story.id,
        markAsViewed
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const img = new Image();
        img.onload = ()=>setIsLoading(false);
        img.onerror = ()=>setIsLoading(false);
        img.src = story.media;
    }, [
        story.media
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (isLoading) return;
        setProgress(0);
        const interval = setInterval(()=>{
            setProgress((prev)=>{
                const newProgress = prev + 100 / (duration * 10);
                if (newProgress >= 100) {
                    clearInterval(interval);
                    onNext();
                    return 100;
                }
                return newProgress;
            });
        }, 100);
        return ()=>clearInterval(interval);
    }, [
        isLoading,
        duration,
        onNext,
        story.id
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "relative w-full h-screen bg-black flex items-center justify-center overflow-hidden",
        children: [
            isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "animate-spin rounded-full h-12 w-12 border-t-2 border-white"
                }, void 0, false, {
                    fileName: "[project]/src/components/StoryViewer.tsx",
                    lineNumber: 59,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/StoryViewer.tsx",
                lineNumber: 58,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "absolute top-0 left-0 right-0 h-1 bg-gray-700 z-40",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "h-full bg-white transition-all duration-100",
                    style: {
                        width: `${progress}%`
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/StoryViewer.tsx",
                    lineNumber: 65,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/StoryViewer.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                src: story.media,
                alt: story.caption || "Story",
                style: {
                    maxWidth: '100vw',
                    maxHeight: '100vh',
                    width: 'auto',
                    height: 'auto'
                },
                className: "block"
            }, void 0, false, {
                fileName: "[project]/src/components/StoryViewer.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "absolute top-4 left-4 right-4 z-30 flex items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                        src: story.user.avatar,
                        alt: story.user.name,
                        className: "w-10 h-10 rounded-full border-2 border-white"
                    }, void 0, false, {
                        fileName: "[project]/src/components/StoryViewer.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-white",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "font-semibold text-sm",
                                children: story.user.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/StoryViewer.tsx",
                                lineNumber: 87,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "text-xs opacity-75",
                                children: [
                                    "@",
                                    story.user.username
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/StoryViewer.tsx",
                                lineNumber: 88,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/StoryViewer.tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/StoryViewer.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this),
            story.caption && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "absolute bottom-4 left-4 right-4 z-30",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                    className: "text-white text-sm bg-black bg-opacity-40 p-3 rounded",
                    children: story.caption
                }, void 0, false, {
                    fileName: "[project]/src/components/StoryViewer.tsx",
                    lineNumber: 95,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/StoryViewer.tsx",
                lineNumber: 94,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "absolute bottom-4 right-4 z-30",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "bg-black bg-opacity-60 text-white px-3 py-2 rounded-full flex items-center gap-2 text-xs",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {}, void 0, false, {
                            fileName: "[project]/src/components/StoryViewer.tsx",
                            lineNumber: 104,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                            children: story.viewCount
                        }, void 0, false, {
                            fileName: "[project]/src/components/StoryViewer.tsx",
                            lineNumber: 105,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/StoryViewer.tsx",
                    lineNumber: 103,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/StoryViewer.tsx",
                lineNumber: 102,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "absolute left-0 top-0 bottom-0 w-1/4 z-10 cursor-pointer transition-all story-nav-zone",
                onClick: onPrevious
            }, void 0, false, {
                fileName: "[project]/src/components/StoryViewer.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "absolute right-0 top-0 bottom-0 w-1/4 z-10 cursor-pointer transition-all story-nav-zone",
                onClick: onNext
            }, void 0, false, {
                fileName: "[project]/src/components/StoryViewer.tsx",
                lineNumber: 114,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/StoryViewer.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/ViewersModal.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ViewersModal
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
"use client";
;
function ViewersModal({ isOpen, viewers, onClose, storyCaption }) {
    if (!isOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end",
        onClick: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "bg-white w-full rounded-t-2xl max-h-96 overflow-y-auto",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                            className: "text-lg font-semibold",
                            children: [
                                "Viewed by (",
                                viewers.length,
                                ")"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ViewersModal.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                            onClick: onClose,
                            className: "text-gray-500 hover:text-gray-700 text-2xl"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ViewersModal.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ViewersModal.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "divide-y divide-gray-100",
                    children: viewers.length > 0 ? viewers.map((viewer)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "p-3 flex items-center gap-3 hover:bg-gray-50",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                    src: viewer.avatar,
                                    alt: viewer.name,
                                    className: "w-10 h-10 rounded-full object-cover"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ViewersModal.tsx",
                                    lineNumber: 47,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "font-medium text-sm",
                                            children: viewer.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ViewersModal.tsx",
                                            lineNumber: 53,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "text-xs text-gray-500",
                                            children: [
                                                "@",
                                                viewer.username
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ViewersModal.tsx",
                                            lineNumber: 54,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ViewersModal.tsx",
                                    lineNumber: 52,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                    className: "text-blue-500 hover:text-blue-600 text-sm font-medium",
                                    children: "Follow"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ViewersModal.tsx",
                                    lineNumber: 56,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, viewer.id, true, {
                            fileName: "[project]/src/components/ViewersModal.tsx",
                            lineNumber: 43,
                            columnNumber: 15
                        }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "p-6 text-center text-gray-500",
                        children: "No one has viewed this story yet"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ViewersModal.tsx",
                        lineNumber: 62,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/ViewersModal.tsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ViewersModal.tsx",
            lineNumber: 26,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ViewersModal.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/data/stories.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
const users = {
    user1: {
        id: "user1",
        username: "sajid.mohd",
        name: "Sajid",
        avatar: "/user1.jpg"
    },
    user2: {
        id: "user2",
        username: "mud.sir",
        name: "mudasir",
        avatar: "/user2.jpg"
    },
    user3: {
        id: "user3",
        username: "faiz.ahmed",
        name: "faiz",
        avatar: "/user3.jpg"
    },
    user4: {
        id: "user4",
        username: "rimsha_afreen",
        name: "rimsha",
        avatar: "/user4.jpg"
    },
    user5: {
        id: "user5",
        username: "john_doe",
        name: "John Doe",
        avatar: "/user5.jpg"
    }
};
const stories = [
    {
        id: "story1",
        userId: "user1",
        user: users.user1,
        type: "image",
        media: "/story1.jpg",
        caption: "music vibes",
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
        media: "/story2.jpg",
        caption: " vibes",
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
        media: "/story3.jpg",
        caption: "Mine",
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
        media: "/story4.jpg",
        caption: "",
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
        media: "/story5.jpg",
        caption: "love",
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
        media: "/story6.jpg",
        caption: "sajid",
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
"[project]/src/pages/stories/[userId].tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StoryPage,
    "getStaticPaths",
    ()=>getStaticPaths,
    "getStaticProps",
    ()=>getStaticProps
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/head.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StoryViewer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/StoryViewer.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ViewersModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ViewersModal.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$stories$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/stories.ts [ssr] (ecmascript)");
;
;
;
;
;
;
function StoryPage({ user, storyGroup, allUsers }) {
    const [currentStoryIndex, setCurrentStoryIndex] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(0);
    const [showViewers, setShowViewers] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [touchStart, setTouchStart] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(0);
    const currentStory = storyGroup.stories[currentStoryIndex];
    const currentUserIndex = allUsers.findIndex((u)=>u.id === user.id);
    const handleNext = ()=>{
        if (currentStoryIndex < storyGroup.stories.length - 1) {
            setCurrentStoryIndex(currentStoryIndex + 1);
        } else if (currentUserIndex < allUsers.length - 1) {
            // Go to next user's stories
            const nextUserId = allUsers[currentUserIndex + 1].id;
            window.location.href = `/stories/${nextUserId}`;
        }
    };
    const handlePrevious = ()=>{
        if (currentStoryIndex > 0) {
            setCurrentStoryIndex(currentStoryIndex - 1);
        } else if (currentUserIndex > 0) {
            // Go to previous user's stories
            const prevUserId = allUsers[currentUserIndex - 1].id;
            window.location.href = `/stories/${prevUserId}`;
        }
    };
    const handleTouchStart = (e)=>{
        setTouchStart(e.touches[0].clientX);
    };
    const handleTouchEnd = (e)=>{
        if (!touchStart) return;
        const touchEnd = e.changedTouches[0].clientX;
        const distance = touchStart - touchEnd;
        const minSwipeDistance = 50;
        if (distance > minSwipeDistance) {
            // Swiped left - go to next
            handleNext();
        } else if (distance < -minSwipeDistance) {
            // Swiped right - go to previous
            handlePrevious();
        }
        setTouchStart(0);
    };
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const handleKeyPress = (e)=>{
            if (e.key === "ArrowRight") handleNext();
            if (e.key === "ArrowLeft") handlePrevious();
            if (e.key === "Escape") {
                window.history.back();
            }
        };
        window.addEventListener("keydown", handleKeyPress);
        return ()=>window.removeEventListener("keydown", handleKeyPress);
    }, [
        handleNext,
        handlePrevious
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("title", {
                        children: `${user.name}'s Stories - Instagram`
                    }, void 0, false, {
                        fileName: "[project]/src/pages/stories/[userId].tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        name: "description",
                        content: `View ${user.name}'s stories on Instagram`
                    }, void 0, false, {
                        fileName: "[project]/src/pages/stories/[userId].tsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        property: "og:type",
                        content: "website"
                    }, void 0, false, {
                        fileName: "[project]/src/pages/stories/[userId].tsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        property: "og:title",
                        content: `${user.name}'s Stories`
                    }, void 0, false, {
                        fileName: "[project]/src/pages/stories/[userId].tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        property: "og:image",
                        content: currentStory.media
                    }, void 0, false, {
                        fileName: "[project]/src/pages/stories/[userId].tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/pages/stories/[userId].tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "relative",
                onTouchStart: handleTouchStart,
                onTouchEnd: handleTouchEnd,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StoryViewer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        story: currentStory,
                        onNext: handleNext,
                        onPrevious: handlePrevious
                    }, void 0, false, {
                        fileName: "[project]/src/pages/stories/[userId].tsx",
                        lineNumber: 93,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                        onClick: ()=>setShowViewers(true),
                        className: "absolute bottom-8 left-8 z-10 bg-black bg-opacity-60 text-white px-4 py-2 rounded-full text-sm hover:bg-opacity-80 transition-all",
                        children: [
                            currentStory.viewCount,
                            " views"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/pages/stories/[userId].tsx",
                        lineNumber: 100,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                        onClick: ()=>window.history.back(),
                        className: "absolute top-8 right-8 z-10 text-white text-3xl hover:opacity-75 transition-opacity",
                        children: "×"
                    }, void 0, false, {
                        fileName: "[project]/src/pages/stories/[userId].tsx",
                        lineNumber: 108,
                        columnNumber: 9
                    }, this),
                    showViewers && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ViewersModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        isOpen: showViewers,
                        viewers: currentStory.user ? [
                            currentStory.user
                        ] : [],
                        onClose: ()=>setShowViewers(false),
                        storyCaption: currentStory.caption
                    }, void 0, false, {
                        fileName: "[project]/src/pages/stories/[userId].tsx",
                        lineNumber: 117,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/pages/stories/[userId].tsx",
                lineNumber: 92,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
const getStaticPaths = async ()=>{
    const storyGroups = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$stories$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getStoryGroups"])();
    const paths = storyGroups.map((group)=>({
            params: {
                userId: group.user.id
            }
        }));
    return {
        paths,
        fallback: false
    };
};
const getStaticProps = async ({ params })=>{
    const userId = params?.userId;
    const user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$stories$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getUserById"])(userId);
    const storyGroups = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$stories$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getStoryGroups"])();
    const storyGroup = storyGroups.find((g)=>g.user.id === userId);
    const allUsers = storyGroups.map((g)=>g.user);
    if (!user || !storyGroup) {
        return {
            notFound: true
        };
    }
    return {
        props: {
            user,
            storyGroup,
            allUsers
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1bbfc315._.js.map