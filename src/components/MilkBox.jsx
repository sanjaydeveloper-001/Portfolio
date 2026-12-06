import milkImage from "../assets/milk.png";

function MilkBox() {
  return (
    <div
      className="relative w-[90%] h-[70vh] rounded-2xl bg-[#E0E0E0] border border-white
        shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_12px_rgba(0,0,0,0.08),0_18px_32px_rgba(0,0,0,0.10),0_36px_64px_rgba(0,0,0,0.10),inset_0_2px_3px_rgba(255,255,255,1),inset_0_-4px_8px_rgba(0,0,0,0.05)]
        transition-all duration-300 ease-out hover:-translate-y-1
        overflow-visible"
    >
      {/* Milk Image */}
      <img
        src={milkImage}
        alt="Milk"
        className="absolute right-0 bottom-0 
          h-[85vh] w-auto object-contain z-10"
      />
    </div>
  );
}

export default MilkBox;