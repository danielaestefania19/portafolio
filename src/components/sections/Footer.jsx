import { profile } from "../../data/content"

export default function Footer() {
  return (
    <footer className="pb-24 lg:pb-10">
      <div className="text-center text-xs text-gray-500">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </div>
    </footer>
  )
}