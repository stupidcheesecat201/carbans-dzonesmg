import Link from "next/link"
import { IconLock } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function Unauthorized() {
  return (
    <div className="flex min-h-[600px] items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-muted p-4">
              <IconLock className="size-8 text-muted-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl">Tidak Diizinkan</CardTitle>
          <CardDescription className="mt-2">
            Anda tidak memiliki akses ke modul ini. Halaman ini dibatasi hanya untuk
            administrator.
          </CardDescription>
        </CardHeader>
        <CardFooter className="flex justify-center">
          <Button asChild>
            <Link href="/dashboard">Kembali ke Ringkasan</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
