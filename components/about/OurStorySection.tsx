const paragraphs = [
  "What happens when a French graduate and a history graduate step into the world of technology?",
  "At ChessNCode, we are finding out.",
  "During our beta testing year, working in partnership with Promoting Queens, we put our approach into practice with two scholars. They came from different academic backgrounds, had different levels of chess experience and took different routes into technology. Both embarked on a journey that challenged the idea that you need a STEM degree to build a future in tech.",
  "Elora, a French graduate and an existing chess player, joined us to develop her technical skills. Within a year, she had progressed into machine learning, demonstrating just how far a learner can go with structured training, commitment and the right support.",
  "Praise came from a very different starting point. A history graduate with no previous chess experience, she had to learn chess from scratch while working through her technology curriculum. She learned to play chess, completed her data analytics curriculum and produced practical projects, which are available on GitHub.",
  "These are two different journeys, but they tell one important story: your degree does not have to define the limits of what you can learn or the career you can pursue.",
  "This is what we are putting into practice at ChessNCode.",
  "Chess is a compulsory part of our programme. We teach our scholars to play, using the game to develop strategic thinking, patience, pattern recognition and decision-making. Alongside chess, they undertake structured technology education, practical projects and mentorship.",
  "We are not simply introducing women to technology. We are giving them the opportunity to learn, build, experiment and demonstrate what they can do. Our GitHub projects offer a window into that work, while our beta testing experience helps us understand, evaluate and improve the way we teach.",
  "We are proud of what our first two scholars have achieved, not because their journeys were identical, but because they show that there is more than one route into technology.",
];

export default function OurStorySection() {
  return (
    <section aria-labelledby="our-story-heading" className="bg-[var(--bg-primary)] px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 id="our-story-heading" className="mb-10 text-3xl font-bold leading-tight text-[var(--text-primary)] sm:text-4xl">
          ChessNCode: Chess-able. Code-able. Employable.
        </h2>
        <div className="space-y-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="border-l-4 border-[var(--brand-primary)] pl-6 text-[var(--text-primary)]">
            <strong>
              At ChessNCode, we believe your starting point should not determine your destination. We are making that belief tangible, one scholar, one chess move and one line of code at a time.
            </strong>
          </p>
        </div>
      </div>
    </section>
  );
}
