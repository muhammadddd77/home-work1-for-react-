import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Person } from "./peopleAtom";

type Props = {
  open: boolean;
  person: Person | null;
  onClose: () => void;
  onSubmit: (name: string, age: number) => void;
};

function PeopleModal({ open, person, onClose, onSubmit }: Props) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    if (person) {
      setName(person.name);
      setAge(String(person.age));
    } else {
      setName("");
      setAge("");
    }
  }, [person]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit(name, Number(age));
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6">
        <div className="flex justify-between mb-5">
          <h1 className="text-xl font-bold">{person ? "Edit Person" : "Add Person"}</h1>
          <button type="button" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required className="border p-3 rounded-lg" />

          <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Age" min="1" required className="border p-3 rounded-lg" />

          <div className="flex gap-3">
            <button type="button" onClick={onClose} className="w-full bg-gray-200 p-3 rounded-lg">Cancel</button>

            <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg">
              {person ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PeopleModal;