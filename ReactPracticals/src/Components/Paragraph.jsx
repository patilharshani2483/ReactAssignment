export const Paragraph = () => {
  const title = "JSX";
  const description =
    "JSX is a syntax extension that allows us to write HTML inside JavaScript in React.";

  return (
    <>
      <p>
        {description} It makes working with {title} easier and more readable.
      </p>
    </>
  );
};