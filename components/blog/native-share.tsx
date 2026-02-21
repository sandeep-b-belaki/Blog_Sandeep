"use client"

import * as React from "react"
import { Share2 } from "lucide-react"

export function NativeShare() {
    const handleShare = async () => {
        try {
            if (navigator.share) {
                await navigator.share({
                    title: "How I Structure Mobile QA Test Plans for Agile Teams",
                    text: "Check out this article by Sandeep B Belaki",
                    url: window.location.href,
                })
            } else {
                await navigator.clipboard.writeText(window.location.href)
                alert("Link copied to clipboard!")
            }
        } catch (e) {
            // AbortError is thrown when a user cancels the share sheet, which is expected behavior.
            console.log("Share dismissed or failed", e)
        }
    }

    return (
        <button
            onClick={handleShare}
            aria-label="Share Article"
            className="p-2 bg-muted rounded-full hover:bg-primary hover:text-primary-foreground text-foreground transition-colors"
            title="Share via device options"
        >
            <Share2 className="w-4 h-4" />
        </button>
    )
}
