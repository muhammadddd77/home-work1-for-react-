import { useAtom } from "jotai";
import { useState } from "react";
import { peopleAtom } from "./peopleAtom";
import type { Person } from "./peopleAtom";
import PeopleModal from "./PeopleModal";

function People() {
  const [people, setPeople] = useAtom(peopleAtom);

  const [open, setOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);

  function handleOpenAdd() {
    setSelectedPerson(null);
    setOpen(true);
  }

  function handleAdd(name: string, age: number) {
    const newPerson = { id: Date.now(), name: name, age: age };

    setPeople([...people, newPerson]);
    handleClose();
  }

  function handleEdit(person: Person) {
    setSelectedPerson(person);
    setOpen(true);
  }

  function handleUpdate(name: string, age: number) {
    const updatedPeople = people.map((person) => {
      if (person.id === selectedPerson?.id) {
        return { ...person, name: name, age: age };
      }

      return person;
    });

    setPeople(updatedPeople);
    handleClose();
  }

  function handleDelete(id: number) {
    setPeople(people.filter((person) => person.id !== id));
  }

  function handleClose() {
    setOpen(false);
    setSelectedPerson(null);
  }

  return (
    <div className="mx-auto mt-10 max-w-5xl p-5">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">People List</h1>
        </div>

        <button onClick={handleOpenAdd} className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700">
          + Add Person
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((person) => (
          <div key={person.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-lg">
            <div className="flex aspect-square w-full items-center justify-center rounded-lg bg-blue-100">
              <h1 className="text-7xl font-bold text-blue-600">
                {person.name.charAt(0).toUpperCase()}
              </h1>
            </div>

            <div className="pt-4">
              <h2 className="text-xl font-bold">{person.name}</h2>
              <p className="mt-2 text-gray-500">Age: {person.age}</p>

              <div className="mt-5 flex gap-3">
                <button onClick={() => handleEdit(person)} className="flex-1 rounded-lg bg-yellow-500 py-2 text-white hover:bg-yellow-600">
                  Edit
                </button>

                <button onClick={() => handleDelete(person.id)} className="flex-1 rounded-lg bg-red-500 py-2 text-white hover:bg-red-600">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {people.length === 0 && (
        <p className="mt-10 text-center text-gray-500">No people found.</p>
      )}

      <PeopleModal open={open} person={selectedPerson} onClose={handleClose} onSubmit={selectedPerson ? handleUpdate : handleAdd} />
    </div>
  );
}

export default People