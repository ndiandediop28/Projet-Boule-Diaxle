export default function DeclarationCard({ title, description, onClick }: any) {
  return (
    <div
      onClick={onClick}
      className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl cursor-pointer transition text-center"
    >
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-500">{description}</p>
    </div>
  );
}