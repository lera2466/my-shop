"use client";

export default function ProtectedPage() {
  return (
    <div className="flex h-screen bg-black">
      <div className="w-screen h-screen flex flex-col space-y-5 justify-center items-center text-white">
        This is a public page.
        <ChangeBackgroundColorButton />
      </div>
    </div>
  );
}

function ChangeBackgroundColorButton() {
  return (
    <button
      type="button"
      onClick={() => {
        document.body.style.backgroundColor =
          document.body.style.backgroundColor === "black" ? "white" : "black";
      }}
    >
      Change Background Color
    </button>
  );
}
