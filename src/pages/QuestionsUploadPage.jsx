import React, { useState } from "react";

const QuestionsUploadPage = () => {
  const [questions, setQuestions] = useState([
    {
      subject: "",
      topic: "",
      question: "",
      options: ["", "", "", ""],
      answer: "",
      image: null
    }
  ]);

  const handleChange = (i, field, value) => {
    const copy = [...questions];
    copy[i][field] = value;
    setQuestions(copy);
  };

  const handleOptionChange = (qi, oi, value) => {
    const copy = [...questions];
    copy[qi].options[oi] = value;
    setQuestions(copy);
  };

  const handleImageChange = (index, file) => {
    const copy = [...questions];
    copy[index].image = file;
    setQuestions(copy);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { subject: "", topic: "", question: "", options: ["", "", "", ""], answer: "", image: null }
    ]);
  };

  const submitQuestions = async () => {
    const formData = new FormData();

    // Add images
    questions.forEach((q) => {
      if (q.image) formData.append("images", q.image);
    });

    // Add text fields
    formData.append("data", JSON.stringify(questions));

    const res = await fetch("http://localhost:5000/questions/add", {
      method: "POST",
      headers: {
        "x-dev-key": process.env.REACT_APP_DEV_KEY
      },
      body: formData
    });

    const data = await res.json();
    console.log(data);
  };

  return (
    <div>
      <h1>Questions Upload Center</h1>

      {questions.map((q, i) => (
        <div key={i} className="box">
          <input placeholder="Subject" onChange={(e) => handleChange(i, "subject", e.target.value)} />
          <input placeholder="Topic" onChange={(e) => handleChange(i, "topic", e.target.value)} />
          <textarea placeholder="Question" onChange={(e) => handleChange(i, "question", e.target.value)} />

          {/* Options */}
          {q.options.map((opt, oi) => (
            <input
              key={oi}
              placeholder={`Option ${oi + 1}`}
              onChange={(e) => handleOptionChange(i, oi, e.target.value)}
            />
          ))}

          {/* Correct answer */}
          <input placeholder="Correct Answer" onChange={(e) => handleChange(i, "answer", e.target.value)} />

          {/* Image upload */}
          <input type="file" accept="image/*" onChange={(e) => handleImageChange(i, e.target.files[0])} />
        </div>
      ))}

      <button onClick={addQuestion}>Add Another Question</button>
      <button onClick={submitQuestions}>Submit Questions</button>
    </div>
  );
};

export default QuestionsUploadPage;
