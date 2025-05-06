import { MessageSquareDiff } from "lucide-react"
import { Button } from "../ui/button"
import Link from "next/link"

const ReqMessage = () => {
  return (
    <div>
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full"
      >
        <Link href="/req-song">
          <MessageSquareDiff size={18} />
        </Link>

      </Button>
    </div>
  )
}
export default ReqMessage