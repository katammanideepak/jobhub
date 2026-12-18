import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

function Graph() {

  const data = [
    { name: "Jan", students: 20 },
    { name: "Feb", students: 35 },
    { name: "Mar", students: 25 },
    { name: "Apr", students: 45 },
    { name: "May", students: 30 }
  ];

  return (
    <div>
      <h2>Student Data</h2>

      <BarChart width={600} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="name" />

        <YAxis />

        <Tooltip />

        <Bar dataKey="students" />
      </BarChart>
    </div>
  );
}

export default Graph;