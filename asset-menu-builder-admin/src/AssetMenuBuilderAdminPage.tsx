import { useState } from "react"
import { AddItem, type Asset } from "./component/AddItem"

export function AssetMenuBuilderAdminPage() {
    const [menuItems, setMenuItems] = useState<Asset[]>([])

    return (
        <>
            <title>Asset Menu Builder Admin</title>
            <link href="/src/style.css" rel="stylesheet" />
            <div className="font-sans bg-slate-800 text-white min-h-screen">
                <div className="p-10">
                    <h1 className="text-3xl font-bold">ASSET MENU BUILDER ADMIN</h1>
                </div>

                <div className="text-center pt-20">
                    <h2 className="text-2xl mb-6">Administration</h2>

                    <div className="mx-auto max-w-2xl rounded-md border border-white p-6">
                        <h3 className="text-xl mb-4">Create Menu Item</h3>
                        <AddItem setMenuItems={setMenuItems} />
                    </div>
                </div>

                <div className="text-center mt-16 px-4">
                    <h3 className="text-xl mb-4">Asset Menu</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full border border-gray-600 text-left">
                            <thead className="bg-gray-700">
                                <tr>
                                    <th className="px-3 py-2 border border-gray-600">ID</th>
                                    <th className="px-3 py-2 border border-gray-600">Label</th>
                                    <th className="px-3 py-2 border border-gray-600">Type</th>
                                    <th className="px-3 py-2 border border-gray-600">Metadata</th>
                                </tr>
                            </thead>
                            <tbody>
                                {menuItems.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-3 py-2 border border-gray-600">{item.id}</td>
                                        <td className="px-3 py-2 border border-gray-600">{item.label}</td>
                                        <td className="px-3 py-2 border border-gray-600">{item.type}</td>
                                        <td className="px-3 py-2 border border-gray-600">
                                            Show in Nav: {item.metaData.showInNav}
                                            {item.metaData.icon && `, Icon: ${item.metaData.icon}`}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

        </>
    )
}