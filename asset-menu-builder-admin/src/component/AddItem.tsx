/* eslint-disable react-refresh/only-export-components */
import { useState } from "react"

type Id = string
type Label = string
type Type = string
type ShowInNav = "Yes" | "No"

type MetaData = Partial<{ icon: string }> & { showInNav: ShowInNav }

export type Asset = {
  id: Id
  label: Label
  type: Type
  metaData: MetaData
}

export function generateId(): Id {
  return `asset-${Math.random().toString(36).substring(2, 5)}`
}

type AddItemProps = {
  setMenuItems: React.Dispatch<React.SetStateAction<Asset[]>>
}

export function AddItem({ setMenuItems }: AddItemProps) {
  const [label, setLabel] = useState<Label>("")
  const [type, setType] = useState<Type>("")
  const [icon, setIcon] = useState("")
  const [showInNav, setShowInNav] = useState<ShowInNav>("No")

  function resetForm() {
    setLabel("")
    setType("laptop")
    setIcon("")
    setShowInNav("No")
  }

  function validateForm(asset: Asset): boolean {
    if (!asset.label.trim() || !asset.type.trim() || !asset.metaData.showInNav) {
      alert("Please fill all required fields!")
      return false
    }
    return true
  }

  const handleAddAsset = (e: React.MouseEvent) => {
    e.preventDefault()

    const newItem: Asset = {
      id: generateId(),
      label,
      type,
      metaData: {
        icon: icon || undefined,
        showInNav,
      },
    }

    const isValid = validateForm(newItem)

    if (!isValid) return

    setMenuItems(prev => [...prev, newItem])
    resetForm()
  }

  return (

    <form className="font-serif">
      <div>
        <div className="flex flex-row justify-center pt-10 space-x-8">
          <div className="flex flex-col">
            <label>Label</label>
            <input
              type="text"
              value={label}
              placeholder="Label..."
              onChange={(e) => setLabel(e.target.value)}
              className="block min-w-0 grow rounded-md border border-gray-600 bg-transparent py-1.5 px-2 text-base text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div className="flex flex-col">
            <label>Type</label>
            <input
              type="text"
              placeholder="Type..."
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="block min-w-0 grow rounded-md border border-gray-600 bg-transparent py-1.5 px-2 text-base text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 sm:text-sm"
            />
          </div>
        </div>

        <div className="flex flex-row justify-center space-x-8 pt-6">
          <div className="flex flex-col">
            <label className="mr-4">Icon</label>
            <input
              type="text"
              placeholder="Icon..."
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              className="block min-w-0 grow rounded-md border border-gray-600 bg-transparent py-1.5 px-2 text-base text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div className="flex items-center space-x-2">
            <label>Show in Nav</label>
            <input
              type="checkbox"
              checked={showInNav === "Yes"}
              onChange={(e) => setShowInNav(e.target.checked ? "Yes" : "No")}
              className="h-5 w-5 rounded border-gray-600 bg-gray-700 text-blue-500 focus:ring-blue-500"
            />
          </div>
        </div>

        <button
          onClick={handleAddAsset}
          className="mt-10 w-full rounded-md bg-blue-600 py-2 text-white hover:bg-blue-700 transition"
        >
          Add Item
        </button>
      </div>
    </form>

  )
}
