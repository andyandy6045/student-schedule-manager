"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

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
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [message, setMessage] = useState("");

  const fetchSchedules = async () => {
    const { data, error } = await supabase
      .from("schedules")
      .select("id, title, category, date")
      .order("date", { ascending: true });

    if (error) {
      console.error(error);
      setMessage("일정 불러오기 실패");
      return;
    }

    setSchedules(data || []);
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  const addSchedule = async () => {
    if (!title || !date) {
      alert("일정 제목과 날짜를 입력하세요.");
      return;
    }

    const { error } = await supabase.from("schedules").insert({
      title,
      category,
      date,
    });

    if (error) {
      console.error(error);
      setMessage("일정 저장 실패");
      return;
    }

    setTitle("");
    setCategory("과제");
    setDate("");
    setMessage("일정이 DB에 저장되었습니다.");
    fetchSchedules();
  };

  const deleteSchedule = async (id: number) => {
    const { error } = await supabase
      .from("schedules")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      setMessage("일정 삭제 실패");
      return;
    }

    setMessage("일정이 삭제되었습니다.");
    fetchSchedules();
  };

  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        background: "#f8fafc",
        minHeight: "100vh",
        color: "#111827",
      }}
    >
      <h1 style={{ fontSize: "32px" }}>대학생 일정관리 웹사이트</h1>
      <p style={{ color: "#475569" }}>
        Supabase DB에 일정이 저장되는 버전입니다.
      </p>

      {message && (
        <p
          style={{
            padding: "10px",
            background: "#e0f2fe",
            borderRadius: "8px",
            color: "#075985",
          }}
        >
          {message}
        </p>
      )}

      <div
        style={{
          marginTop: "20px",
          display: "grid",
          gap: "10px",
          maxWidth: "400px",
        }}
      >
        <input
          placeholder="일정 제목"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "10px", color: "#111827" }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: "10px", color: "#111827" }}
        >
          <option>과제</option>
          <option>시험</option>
          <option>수업</option>
          <option>개인</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ padding: "10px", color: "#111827" }}
        />

        <button
          onClick={addSchedule}
          style={{
            padding: "10px",
            background: "black",
            color: "white",
            border: "none",
          }}
        >
          일정 추가
        </button>
      </div>

      <div style={{ marginTop: "30px" }}>
        <h2>일정 목록</h2>

        {schedules.length === 0 ? (
          <p style={{ color: "#64748b" }}>등록된 일정이 없습니다.</p>
        ) : (
          schedules.map((schedule) => (
            <div
              key={schedule.id}
              style={{
                padding: "15px",
                marginBottom: "10px",
                background: "white",
                borderRadius: "10px",
              }}
            >
              <strong>{schedule.title}</strong>
              <p>
                {schedule.category} · {schedule.date}
              </p>

              <button
                onClick={() => deleteSchedule(schedule.id)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                }}
              >
                삭제
              </button>
            </div>
          ))
        )}
      </div>
    </main>
  );
}