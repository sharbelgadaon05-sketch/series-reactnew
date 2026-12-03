import SeriesCard from "./SeriesCard.jsx";

function SeriesList({ series, savedIds, toggleSaved }) {
  return (
    <section className="series-list">

      {series.map((item) => (
        <SeriesCard
          key={item.id}
          title={item.title}
          genre={item.genre}
          startYear={item.startYear}
          creator={item.creator.name}
          ended={item.ended}
          nextYear={item.nextSeason?.year}
          seasons={item.seasons}
          saved={savedIds.includes(item.id)}
          onToggleSaved={() => toggleSaved(item.id)}
        />
      ))}

    </section>
  );
}

export default SeriesList;