const FilterBar = ({ categories, active, onChange }) => {
  return (
    <div className="flex flex-wrap gap-2 md:justify-end">
      {categories.map((category) => {
        const isActive = category.id === active

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onChange(category.id)}
            className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition duration-300 ${
              isActive
                ? 'border-ink bg-ink text-white'
                : 'border-ink/10 bg-white/60 text-ink/60 hover:border-ink/20 hover:text-ink'
            }`}
          >
            {category.label}
          </button>
        )
      })}
    </div>
  )
}

export default FilterBar
