import { Share2, MessageCircle, Send, Facebook, Twitter, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { trackEvent } from "@/hooks/useGoogleAnalytics";

interface ShareButtonsProps {
  url: string;
  title: string;
  description?: string;
}

export function ShareButtons({ url, title, description }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedText = encodeURIComponent(description || title);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copiado!");
      trackEvent("share", { platform: "copy_link", url });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Erro ao copiar link");
    }
  };

  const handleShare = (platform: string, shareUrl: string) => {
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=400");
    trackEvent("share", { platform, url });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium flex items-center gap-2">
        <Share2 className="h-4 w-4" />
        Compartilhar:
      </span>

      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          handleShare(
            "whatsapp",
            `https://wa.me/?text=${encodedText}%20${encodedUrl}`
          )
        }
      >
        <MessageCircle className="h-4 w-4 mr-1" />
        WhatsApp
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          handleShare(
            "telegram",
            `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`
          )
        }
      >
        <Send className="h-4 w-4 mr-1" />
        Telegram
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          handleShare(
            "facebook",
            `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
          )
        }
      >
        <Facebook className="h-4 w-4 mr-1" />
        Facebook
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          handleShare(
            "twitter",
            `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`
          )
        }
      >
        <Twitter className="h-4 w-4 mr-1" />
        Twitter
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={handleCopyLink}
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 mr-1" />
            Copiado!
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 mr-1" />
            Copiar Link
          </>
        )}
      </Button>
    </div>
  );
}
