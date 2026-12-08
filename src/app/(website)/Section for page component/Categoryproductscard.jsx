const Categoryproductscard = ({ category }) => {
  return (
    <a
      href={`/category/${category.name.toLowerCase()}`}
      className="group flex h-36 flex-col items-center justify-center rounded-[4px] border border-[#b3b3b3] px-3 text-center text-black transition-colors duration-200 hover:border-black hover:bg-[#DB4444] hover:text-white focus:border-black focus:bg-black focus:text-white"
    >
      <img
        src={category.image.src ?? category.image}
        alt=""
        className="h-14 w-14 object-contain transition duration-200 group-hover:brightness-0 group-hover:invert group-focus:brightness-0 group-focus:invert"
      />
      <span className="mt-3 text-xs font-normal">{category.name}</span>
    </a>
  );
};

export default Categoryproductscard;
