import Link from "next/link"
import { Button } from "../ui/button"
import { Plus } from "lucide-react"

const AddNew = () => {
  return (
    <div>
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full"
      >
        <Link href="/add-song">

          <Plus size={18} />
        </Link>

      </Button>
    </div>
  )
}
export default AddNew