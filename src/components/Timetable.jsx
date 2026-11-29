import { DAYS, DAY_NAMES, PERIODS } from "../utils";

function Timetable({ lectures }) {
  const findLecture = (day, period) => {
    return lectures.find((lec) => (lec.times || []).some((t) => t.day === day && t.period === period));
  };

  return (
    <table className="timetable">
      <thead>
        <tr>
          <th></th>
          {DAYS.map((d) => (
            <th key={d}>{DAY_NAMES[d]}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {PERIODS.map((p) => (
          <tr key={p}>
            <th>{p}교시</th>
            {DAYS.map((d) => {
              const lec = findLecture(d, p);
              return (
                <td key={d} className={lec ? "filled" : ""}>
                  {lec && (
                    <>
                      <div className="cell-title">{lec.subjectName}</div>
                      <div className="cell-sub">{lec.classNum}분반</div>
                    </>
                  )}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Timetable;
