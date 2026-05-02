// // src/app/owner/settings/page.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { toast } from "sonner";

// interface Manager {
//   _id: string;
//   name: string;
//   isActive: boolean;
// }

// export default function SettingsPage() {
//   const [managers, setManagers] = useState<Manager[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [name, setName] = useState("");
//   const [password, setPassword] = useState("");

//   const [selected, setSelected] = useState<Manager | null>(null);
//   const [newPassword, setNewPassword] = useState("");

//   // fetch managers
//   const fetchManagers = async () => {
//     try {
//       const res = await fetch("/api/owner/managers");
//       const data = await res.json();

//       if (data.success) setManagers(data.managers);
//       else toast.error("Failed to fetch managers");
//     } catch {
//       toast.error("Error fetching managers");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchManagers();
//   }, []);

//   // create manager
//   const createManager = async () => {
//     if (!name || !password) return toast.error("Fill all fields");

//     const id = toast.loading("Creating manager...");

//     const res = await fetch("/api/owner/managers", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name, password }),
//     });

//     const data = await res.json();

//     if (data.success) {
//       setManagers([data.manager, ...managers]);
//       setName("");
//       setPassword("");
//       toast.success("Manager created", { id });
//     } else {
//       toast.error(data.message || "Failed", { id });
//     }
//   };

//   // update manager
//   const updateManager = async () => {
//     if (!selected) return;

//     const payload: any = {
//     //   name: selected.name,
//       isActive: selected.isActive,
//     };

//     if (newPassword) payload.password = newPassword;

//     const id = toast.loading("Updating...");

//     const res = await fetch(`/api/owner/managers/${selected._id}`, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload),
//     });

//     const data = await res.json();
//     console.log(data);

//     if (data.success) {
//       setManagers((prev) =>
//         prev.map((m) => (m._id === selected._id ? { ...selected } : m))
//       );

//       setSelected(null);
//       setNewPassword("");
//       toast.success("Updated", { id });
//     } else {
//       toast.error("Update failed", { id });
//     }
//   };

//   const activeManagers = managers.filter((m) => m.isActive);
//   const inactiveManagers = managers.filter((m) => !m.isActive);

//   if (loading) return <div className="p-6">Loading...</div>;

//   return (
//     <div className="p-6 max-w-5xl mx-auto">
//       <h1 className="text-2xl font-bold mb-6">Settings</h1>

//       {/* Create Manager */}
//       <div className="flex gap-2 mb-6">
//         <input
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           placeholder="Name"
//           className="border p-2"
//         />
//         <input
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           placeholder="Password"
//           className="border p-2"
//         />
//         <button onClick={createManager} className="bg-blue-600 text-white px-4">
//           Create
//         </button>
//       </div>

//       {/* Active */}
//       <h2 className="font-semibold mb-2">Active Managers</h2>
//       {activeManagers.map((m) => (
//         <div key={m._id} onClick={() => setSelected({ ...m })} className="border p-2 mb-2 cursor-pointer">
//           {m.name}
//         </div>
//       ))}

//       {/* Inactive */}
//       <h2 className="font-semibold mt-6 mb-2">Inactive Managers</h2>
//       {inactiveManagers.map((m) => (
//         <div key={m._id} onClick={() => setSelected({ ...m })} className="border p-2 mb-2 cursor-pointer">
//           {m.name}
//         </div>
//       ))}

//       {/* Modal */}
//       {selected && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//           <div className="bg-white p-6 rounded flex flex-col gap-3">
//             <input
//               value={selected.name}
//               onChange={(e) => setSelected({ ...selected, name: e.target.value })}
//               className="border p-2"
//               disabled
//             />

//             <input
//               placeholder="New Password"
//               value={newPassword}
//               onChange={(e) => setNewPassword(e.target.value)}
//               className="border p-2"
//             />

//             <button
//               onClick={() => setSelected({ ...selected, isActive: !selected.isActive })}
//               className="bg-gray-200 p-2"
//             >
//               {selected.isActive ? "Deactivate" : "Activate"}
//             </button>

//             <button onClick={updateManager} className="bg-green-600 text-white p-2">
//               Update
//             </button>

//             <button onClick={() => setSelected(null)}>Close</button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { UserPlus, Power, Key } from "lucide-react";

interface Manager {
  _id: string;
  name: string;
  isActive: boolean;
}

export default function SettingsPage() {
  const [managers, setManagers] = useState<Manager[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const [selected, setSelected] = useState<Manager | null>(null);
  const [newPassword, setNewPassword] = useState("");

  const fetchManagers = async () => {
    try {
      const res = await fetch("/api/owner/managers");
      const data = await res.json();

      if (data.success) setManagers(data.managers);
      else toast.error("Failed to fetch");
    } catch {
      toast.error("Error fetching");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchManagers();
  }, []);

  // CREATE
  const createManager = async () => {
    if (!name || !password) return toast.error("Fill all fields");

    const id = toast.loading("Creating...");

    const res = await fetch("/api/owner/managers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, password }),
    });

    const data = await res.json();

    if (data.success) {
      setManagers([data.manager, ...managers]);
      setName("");
      setPassword("");
      toast.success("Created", { id });
    } else {
      toast.error("Failed", { id });
    }
  };

  // UPDATE
  const updateManager = async () => {
    if (!selected) return;

    const payload: any = {
      isActive: selected.isActive,
    };

    if (newPassword) payload.password = newPassword;

    const id = toast.loading("Updating...");

    const res = await fetch(`/api/owner/managers/${selected._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (data.success) {
      setManagers((prev) =>
        prev.map((m) => (m._id === selected._id ? { ...selected } : m))
      );
      setSelected(null);
      setNewPassword("");
      toast.success("Updated", { id });
    } else {
      toast.error("Failed", { id });
    }
  };

  const activeManagers = managers.filter((m) => m.isActive);
  const inactiveManagers = managers.filter((m) => !m.isActive);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">

      {/* HEADER */}
      <h1 className="text-2xl font-semibold">Settings</h1>

      {/* CREATE CARD */}
      <div className="bg-white border rounded-2xl shadow-sm p-5 space-y-4">
        <div className="flex items-center gap-2 font-medium">
          <UserPlus size={18} />
          Create Manager
        </div>

        <div className="flex gap-3 flex-wrap">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Manager name"
            className="border px-3 py-2 rounded-xl flex-1 min-w-[150px]"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="border px-3 py-2 rounded-xl flex-1 min-w-[150px]"
          />
          <button
            onClick={createManager}
            className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700"
          >
            Create
          </button>
        </div>
      </div>

      {/* MANAGERS LIST */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* ACTIVE */}
        <ManagerSection
          title="Active Managers"
          data={activeManagers}
          onClick={setSelected}
        />

        {/* INACTIVE */}
        <ManagerSection
          title="Inactive Managers"
          data={inactiveManagers}
          onClick={setSelected}
        />
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9 }}
              className="bg-white p-6 rounded-2xl shadow-lg w-80 space-y-4"
            >
              <h2 className="font-semibold text-lg">Manage Manager</h2>

              <input
                value={selected.name}
                disabled
                className="border p-2 rounded-xl w-full"
              />

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Key size={14} />
                Change Password
              </div>

              <input
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="border p-2 rounded-xl w-full"
              />

              {/* TOGGLE */}
              <button
                onClick={() =>
                  setSelected({
                    ...selected,
                    isActive: !selected.isActive,
                  })
                }
                className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl ${
                  selected.isActive
                    ? "bg-red-100 text-red-600"
                    : "bg-green-100 text-green-600"
                }`}
              >
                <Power size={16} />
                {selected.isActive ? "Deactivate" : "Activate"}
              </button>

              {/* ACTIONS */}
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setSelected(null)}
                  className="px-3 py-1 border rounded-lg"
                >
                  Cancel
                </button>

                <button
                  onClick={updateManager}
                  className="px-3 py-1 bg-green-600 text-white rounded-lg"
                >
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 🔥 Manager Card Section */
function ManagerSection({
  title,
  data,
  onClick,
}: {
  title: string;
  data: Manager[];
  onClick: (m: Manager) => void;
}) {
  return (
    <div className="space-y-3">
      <h2 className="font-medium text-gray-700">{title}</h2>

      {data.length === 0 && (
        <p className="text-sm text-gray-400">No managers</p>
      )}

      {data.map((m, i) => (
        <motion.div
          key={m._id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => onClick(m)}
          className="p-3 border rounded-xl bg-white shadow-sm cursor-pointer hover:shadow-md transition flex justify-between items-center"
        >
          <span>{m.name}</span>

          <span
            className={`text-xs px-2 py-1 rounded-full ${
              m.isActive
                ? "bg-green-100 text-green-700"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {m.isActive ? "Active" : "Inactive"}
          </span>
        </motion.div>
      ))}
    </div>
  );
}