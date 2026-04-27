"use client";

import { useState } from "react";

type Schedule = {
  id: number;
  title: string;
  category: string;
  date: string;
};

export default function Home() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("과제");
  const [date, setDate] = useState("");
  const [filter, setFilter] = useState("전체");

  const [schedules, setSchedules] = useState<Schedule[]>([
    { id: 1, title: "전공세미나 중간발표", category: "과제", date: "2026-04-30" },
    { id: 2, title: "데이터베이스 시험", category: "시험", date: "2026-05-03" },
  ]);

  const getDday = (targetDate: string) => {
    const today = new Date();
    const target = new Date(targetDate);

    today.setHours(0, 0, 0, 0);
    target.setHours(0, 0, 0, 0);

    const diff = target.getTime() - today.getTime();
    const day = Math.ceil(diff / (1000 * 60 * 60 * 24));

    if (day === 0) return "D-Day";
    if (day > 0) return `D-${day}`;
    return `D+${Math.abs(day)}`;
  };

  const addSchedule = () => {
    if (!title || !date) {
      alert("일정 제목과 날짜를 입력하세요.");
      return;
    }

    const newSchedule = {
      id: Date.now(),
      title,
      category,
      date,
    };

    setSchedules([...schedules, newSchedule]);
    setTitle("");
    setCategory("과제");
    setDate("");
  };

  const deleteSchedule = (id: number) => {
    setSchedules(schedules.filter((schedule) => schedule.id !== id));
  };

  const filteredSchedules =
    filter === "전체"
      ? schedules
      : schedules.filter((schedule) => schedule.category === filter);

  const todaySchedules = schedules.filter((schedule) => {
    const today = new Date().toISOString().slice(0, 10);
    return schedule.date === today;
  });

  const importantSchedules = schedules
    .filter((schedule) => schedule.category === "과제" || schedule.category === "시험")
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <main
  style={{
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    background: "#f8fafc",
    minHeight: "100vh",
    color: "#111827"  // ← 이거 추가
  }}
>
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>대학생 일정관리 웹사이트</h1>
      <p style={{ color: "#64748b" }}>과제와 시험 일정을 D-Day로 관리하는 MVP입니다.</p>

      <section style={{ marginTop: "30px", padding: "20px", background: "white", borderRadius: "16px" }}>
        <h2>일정 추가</h2>

        <div style={{ display: "grid", gap: "10px", maxWidth: "420px" }}>
          <input
            placeholder="예: 전공세미나 발표 준비"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1" }}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1" }}
          >
            <option>수업</option>
            <option>과제</option>
            <option>시험</option>
            <option>개인</option>
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1" }}
          />

          <button
            onClick={addSchedule}
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              background: "black",
              color: "white",
              cursor: "pointer",
            }}
          >
            일정 추가
          </button>
        </div>
      </section>

      <section style={{ marginTop: "30px", display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
        <div style={{ padding: "20px", background: "white", borderRadius: "16px" }}>
          <h2>오늘 일정</h2>
          {todaySchedules.length === 0 ? (
            <p style={{ color: "#64748b" }}>오늘 일정이 없습니다.</p>
          ) : (
            todaySchedules.map((schedule) => (
              <div key={schedule.id}>
                <strong>{schedule.title}</strong>
                <p>{schedule.category}</p>
              </div>
            ))
          )}
        </div>

        <div style={{ padding: "20px", background: "white", borderRadius: "16px" }}>
          <h2>과제/시험 임박 일정</h2>
          {importantSchedules.map((schedule) => (
            <div key={schedule.id} style={{ marginTop: "10px", padding: "12px", border: "1px solid #e2e8f0", borderRadius: "12px" }}>
              <strong>{schedule.title}</strong>
              <p>{schedule.category} · {schedule.date}</p>
              <span style={{ fontWeight: "bold", color: "#dc2626" }}>{getDday(schedule.date)}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: "30px", padding: "20px", background: "white", borderRadius: "16px" }}>
        <h2>전체 일정 목록</h2>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
          {["전체", "수업", "과제", "시험", "개인"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              style={{
                padding: "8px 12px",
                borderRadius: "20px",
                border: "1px solid #cbd5e1",
                background: filter === item ? "black" : "white",
                color: filter === item ? "white" : "black",
                cursor: "pointer",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gap: "12px" }}>
          {filteredSchedules.map((schedule) => (
            <div
              key={schedule.id}
              style={{
                padding: "16px",
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <strong>{schedule.title}</strong>
                <p style={{ margin: "6px 0", color: "#64748b" }}>
                  {schedule.category} · {schedule.date} · {getDday(schedule.date)}
                </p>
              </div>

              <button
                onClick={() => deleteSchedule(schedule.id)}
                style={{
                  padding: "8px 10px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#ef4444",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                삭제
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}