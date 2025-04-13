import React, { useState } from 'react';
import { FaTooth } from 'react-icons/fa'; // ikona zęba

const upperTeeth = Array.from({ length: 14 }, (_, i) => ({ id: `top-${i + 1}`, arch: 'top', number: i + 1 }));
const lowerTeeth = Array.from({ length: 14 }, (_, i) => ({ id: `bottom-${i + 1}`, arch: 'bottom', number: i + 1 }));

const fullTeeth = [...upperTeeth, ...lowerTeeth];

function DentalArch() {
    const [selectedTooth, setSelectedTooth] = useState(null);

    const renderTooth = (tooth, index, total, radius, offsetAngle) => {
        const angle = (index / total) * Math.PI + offsetAngle;
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);

        const isSelected = selectedTooth === tooth.id;

        return (
            <button
                key={tooth.id}
                onClick={() => setSelectedTooth(tooth.id)}
                className={`
          absolute w-12 h-12 rounded-full flex flex-col justify-center items-center text-xs font-bold
          border shadow-md transition-transform duration-200
          ${isSelected ? 'bg-emerald-500 text-white scale-110' : 'bg-white hover:bg-gray-100'}
        `}
                style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: 'translate(-50%, -50%)',
                }}
                title={`Ząb ${tooth.number}`}
            >
                <FaTooth className="mb-1" />
                {tooth.number}
            </button>
        );
    };

    return (
        <div className="relative w-[500px] h-[500px] mx-auto mt-10 bg-indigo-600 rounded-full">
            {/* Górny łuk */}
            {upperTeeth.map((tooth, i) =>
                renderTooth(tooth, i, upperTeeth.length, 180, Math.PI) // offset = π for upper
            )}

            {/* Dolny łuk */}
            {lowerTeeth.map((tooth, i) =>
                renderTooth(tooth, i, lowerTeeth.length, 180, 0) // offset = 0 for lower
            )}
        </div>
    );
}
export default DentalArch;
