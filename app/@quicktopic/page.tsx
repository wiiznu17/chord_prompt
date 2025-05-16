const Page = () => {
  return (
    <div className="flex items-center justify-center bg-background text-foreground">
      <div className="w-full max-w-2xl p-6 bg-card rounded-lg shadow-lg">
        <h1 className="text-4xl font-bold text-center mb-4 text-primary">
         Potae Website
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Welcome to the Guitar Chord Website! Here, you can explore a wide
          range of guitar chords, learn how to play them, and improve your
          skills. Whether you&rsquo;re a beginner or an experienced guitarist, this
          is the perfect place to enhance your musical journey.
        </p>
      </div>
    </div>
  );
};

export default Page;