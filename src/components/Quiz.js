import React, { useState } from 'react';
import './Quiz.css';

const Quiz = ({ module, onComplete, onReviewModule }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  // Questions for Mounter Basics (Module 1)
  const mounterBasicsQuestions = [
    {
      id: 1,
      question: "What is the first step in the production start procedure?",
      options: [
        "Switch on the main supply",
        "Wear safety gear",
        "Start the conveyor belt",
        "Inspect finished products"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "Why is it important to check emergency stops before starting the machine?",
      options: [
        "To ensure fast production speed",
        "To confirm safety mechanisms are functional",
        "To reduce electricity consumption",
        "To check conveyor speed"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "Which document must be verified before starting the production?",
      options: [
        "Maintenance sheet",
        "Production order/Job sheet",
        "Quality audit report",
        "Shift attendance register"
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "What should be inspected on the machine before running?",
      options: [
        "Oil leaks, alignment, and cleanliness",
        "Only the conveyor belt",
        "Only the motor condition",
        "Only the cooling fan"
      ],
      correctAnswer: 0
    },
    {
      id: 5,
      question: "What is the purpose of checking raw materials before starting production?",
      options: [
        "To increase machine life",
        "To avoid wastage and defects",
        "To reduce operator workload",
        "To record machine downtime"
      ],
      correctAnswer: 1
    },
    {
      id: 6,
      question: "Why is lubrication checked before production?",
      options: [
        "To prevent overheating and wear",
        "To reduce operator fatigue",
        "To improve visual inspection",
        "To increase electricity savings"
      ],
      correctAnswer: 0
    },
    {
      id: 7,
      question: "Which of the following is a critical safety requirement before production begins?",
      options: [
        "Safety guards in place",
        "Spare parts availability",
        "Tools arranged neatly",
        "Labels on finished goods"
      ],
      correctAnswer: 0
    },
    {
      id: 8,
      question: "What is the role of the line supervisor during production start?",
      options: [
        "Adjust speed of conveyor",
        "Verify checklist and authorize startup",
        "Replace faulty raw material",
        "Switch off safety alarms"
      ],
      correctAnswer: 1
    },
    {
      id: 9,
      question: "What must be done if abnormalities are detected during initial inspection?",
      options: [
        "Ignore and continue production",
        "Report to maintenance and hold start",
        "Restart the machine immediately",
        "Record but continue running"
      ],
      correctAnswer: 1
    },
    {
      id: 10,
      question: "Why is a trial run conducted before full production?",
      options: [
        "To save raw material",
        "To confirm machine and material setup correctness",
        "To check supervisor's approval",
        "To update daily records"
      ],
      correctAnswer: 1
    },
    {
      id: 11,
      question: "What should be checked about tools before starting production?",
      options: [
        "They are brand new",
        "They are clean and in proper condition",
        "They are arranged alphabetically",
        "They are stored in a toolbox"
      ],
      correctAnswer: 1
    },
    {
      id: 12,
      question: "Why should the machine panel indicators be checked?",
      options: [
        "To verify lights are working for aesthetics",
        "To confirm system readiness and fault status",
        "To save electricity",
        "To display production count"
      ],
      correctAnswer: 1
    },
    {
      id: 13,
      question: "What must be ensured regarding raw materials in storage?",
      options: [
        "Proper labeling and FIFO usage",
        "Stored only in bulk",
        "Randomly stacked",
        "Only new stock used"
      ],
      correctAnswer: 0
    },
    {
      id: 14,
      question: "What is the purpose of PPE (Personal Protective Equipment) during production start?",
      options: [
        "Improve speed of production",
        "Protect workers from hazards",
        "Reduce noise levels",
        "Monitor output quality"
      ],
      correctAnswer: 1
    },
    {
      id: 15,
      question: "When starting production, who should be informed after setup is complete?",
      options: [
        "Machine operator only",
        "Quality inspector",
        "Line supervisor/Shift in-charge",
        "Maintenance team leader"
      ],
      correctAnswer: 2
    },
    {
      id: 16,
      question: "What should be verified about the power supply before production?",
      options: [
        "Voltage and connections are stable",
        "It comes from renewable sources",
        "It is less than 200V",
        "It is switched off during checks"
      ],
      correctAnswer: 0
    },
    {
      id: 17,
      question: "Why should conveyor belts be checked before startup?",
      options: [
        "To ensure smooth flow of materials",
        "To confirm speed matches supervisor preference",
        "To reduce lubrication requirement",
        "To save power"
      ],
      correctAnswer: 0
    },
    {
      id: 18,
      question: "What should be checked regarding product specifications before starting?",
      options: [
        "Size, dimensions, and tolerance as per order",
        "Weight only",
        "Labeling only",
        "Quantity only"
      ],
      correctAnswer: 0
    },
    {
      id: 19,
      question: "Why is communication with quality control important during production start?",
      options: [
        "To confirm test samples meet standards",
        "To reduce operator fatigue",
        "To adjust machine noise levels",
        "To update production counts"
      ],
      correctAnswer: 0
    },
    {
      id: 20,
      question: "What is the final confirmation step before mass production begins?",
      options: [
        "Supervisor approval after trial run results",
        "Turning off machine alarms",
        "Reporting to HR",
        "Signing attendance sheet"
      ],
      correctAnswer: 0
    }
  ];
  const typesOfHeadQuestions = [
  {
    id: 1,
    question: "How many models are there in the NPM series?",
    options: [
      "Two",
      "Three",
      "Four",
      "Five"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "Which of the following is NOT a model in the NPM series?",
    options: [
      "NPM-W",
      "NPM-D2",
      "NPM-TT",
      "NPM-X2"
    ],
    correctAnswer: 4
  },
  {
    id: 3,
    question: "What varies according to the model chosen in the NPM series?",
    options: [
      "PCB size only",
      "Nozzle head combinations and installable conveyors",
      "Power supply",
      "Component shapes"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "The NPM series can place components of what kind of shapes?",
    options: [
      "Only circular components",
      "Only rectangular components",
      "Various irregular-shaped components",
      "Only square components"
    ],
    correctAnswer: 3
  },
  {
    id: 5,
    question: "What is the size limit for PCBs applicable in the NPM series?",
    options: [
      "500 x 400 mm",
      "600 x 450 mm",
      "750 x 550 mm",
      "800 x 600 mm"
    ],
    correctAnswer: 3
  },
  {
    id: 6,
    question: "What type of components can the NPM series place?",
    options: [
      "Only standard chips",
      "Minute chips to QFP components",
      "Only QFP components",
      "Only minute chips"
    ],
    correctAnswer: 2
  },
  {
    id: 7,
    question: "The supply units in the NPM series can be changed based on what?",
    options: [
      "PCB size",
      "Machine speed",
      "Component's style of packing",
      "Nozzle tip size"
    ],
    correctAnswer: 3
  },
  {
    id: 8,
    question: "Which model in the NPM series supports various nozzle head combinations?",
    options: [
      "Only NPM-W",
      "NPM-W, NPM-D2, and NPM-TT",
      "Only NPM-TT",
      "No models support different nozzle head combinations"
    ],
    correctAnswer: 2
  },
  {
    id: 9,
    question: "What does the abbreviation QFP stand for in context with components?",
    options: [
      "Quadrilateral Flat Package",
      "Quad Flat Package",
      "Quality Functional Package",
      "Quick Fix Package"
    ],
    correctAnswer: 2
  },
  {
    id: 10,
    question: "What is a key feature of the NPM-D2 model?",
    options: [
      "Only installs single nozzle",
      "Supports multiple conveyors",
      "Nozzle head combinations vary with model",
      "Only for large PCB sizes"
    ],
    correctAnswer: 3
  },
  {
    id: 11,
    question: "Which of the following is true about the NPM-TT model?",
    options: [
      "It can place minute chips only",
      "It supports different conveyor installation options",
      "It only handles circular components",
      "It cannot handle irregular shapes"
    ],
    correctAnswer: 2
  },
  {
    id: 12,
    question: "What is one primary factor that influences the configuration of the NPM series machines?",
    options: [
      "Type of electrical power supply",
      "Nozzle head combinations and conveyors",
      "Operator experience level",
      "Location of use"
    ],
    correctAnswer: 2
  },
  {
    id: 13,
    question: "What is the max PCB dimension suitable for the NPM series?",
    options: [
      "750 x 550 mm",
      "500 x 450 mm",
      "900 x 650 mm",
      "650 x 550 mm"
    ],
    correctAnswer: 1
  },
  {
    id: 14,
    question: "What kind of component packing influences the NPM supply units?",
    options: [
      "Plastic vs. metal packing",
      "Component's style of packing",
      "Weight of components",
      "Color of components"
    ],
    correctAnswer: 2
  },
  {
    id: 15,
    question: "Can the NPM series place components larger than QFP type?",
    options: [
      "Yes",
      "No",
      "Only for some models",
      "Only with special heads"
    ],
    correctAnswer: 1
  },
  {
    id: 16,
    question: "Which feature differs among the NPM-W, NPM-D2, and NPM-TT models?",
    options: [
      "Electrical power consumption",
      "Nozzle head combinations and conveyors",
      "Component tray colors",
      "Operating temperature"
    ],
    correctAnswer: 2
  },
  {
    id: 17,
    question: "What is the function of the nozzle head in the NPM series?",
    options: [
      "To supply power to the PCB",
      "To place components on PCB",
      "To clean the PCB surface",
      "To cool the components"
    ],
    correctAnswer: 2
  },
  {
    id: 18,
    question: "Is the NPM series capable of placing irregular-shaped components?",
    options: [
      "No, only regular shapes",
      "Yes, various irregular shapes",
      "Only circular parts",
      "Only large parts"
    ],
    correctAnswer: 2
  },
  {
    id: 19,
    question: "What aspect of the PCB influences the choice of the NPM model?",
    options: [
      "PCB color",
      "PCB size",
      "PCB thickness",
      "PCB material type"
    ],
    correctAnswer: 2
  },
  {
    id: 20,
    question: "How does the NPM handle changes in component size or shape?",
    options: [
      "Fixed nozzles",
      "Configurable nozzle heads and supply units",
      "Same nozzle for all sizes",
      "Only manual adjustment possible"
    ],
    correctAnswer: 2
  }
  ];
  
  const mounterComponentsQuestions = [
  {
    id: 1,
    question: "Which component is responsible for providing structural support to the entire machine?",
    options: ["Motor", "Base Frame", "Control Panel", "Conveyor"],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "The rotating part that drives motion in the machine is known as:",
    options: ["Pulley", "Gear", "Shaft", "Lever"],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Which component converts electrical energy into mechanical energy?",
    options: ["Motor", "Bearing", "Belt", "Coupling"],
    correctAnswer: 0
  },
  {
    id: 4,
    question: "The function of bearings in the machine is to:",
    options: ["Provide lubrication", "Reduce friction and support rotation", "Control speed", "Supply electricity"],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "The flat surface used for mounting and positioning components is called:",
    options: ["Base Plate", "Pulley", "Shaft", "Rotor"],
    correctAnswer: 0
  },
  {
    id: 6,
    question: "Which component is used to transfer power from one shaft to another?",
    options: ["Bearing", "Coupling", "Bolt", "Clamp"],
    correctAnswer: 1
  },
  {
    id: 7,
    question: "The toothed wheel designed to transmit torque is called:",
    options: ["Pulley", "Gear", "Belt", "Clamp"],
    correctAnswer: 1
  },
  {
    id: 8,
    question: "Which component is responsible for guiding linear motion?",
    options: ["Shaft", "Guide Rail", "Motor", "Control Panel"],
    correctAnswer: 1
  },
  {
    id: 9,
    question: "The protective casing around moving parts is referred to as:",
    options: ["Cover Guard", "Pulley", "Frame", "Plate"],
    correctAnswer: 0
  },
  {
    id: 10,
    question: "Which component helps in transmitting rotary motion using a belt?",
    options: ["Gear", "Pulley", "Shaft", "Bearing"],
    correctAnswer: 1
  },
  {
    id: 11,
    question: "The electrical unit that houses controls and switches is:",
    options: ["Gearbox", "Control Panel", "Motor Housing", "Power Supply Unit"],
    correctAnswer: 1
  },
  {
    id: 12,
    question: "Which component is used to reduce or increase rotational speed?",
    options: ["Coupling", "Gearbox", "Pulley", "Shaft"],
    correctAnswer: 1
  },
  {
    id: 13,
    question: "The smooth cylindrical part that rotates and supports loads is the:",
    options: ["Shaft", "Pulley", "Rotor", "Armature"],
    correctAnswer: 0
  },
  {
    id: 14,
    question: "Fasteners used for holding machine parts together are:",
    options: ["Bearings", "Bolts and Nuts", "Couplings", "Bushings"],
    correctAnswer: 1
  },
  {
    id: 15,
    question: "Which machine component prevents misalignment between shafts?",
    options: ["Bearing", "Coupling", "Frame", "Pulley"],
    correctAnswer: 1
  },
  {
    id: 16,
    question: "The function of the gear train is to:",
    options: ["Supply power", "Transmit motion with torque and speed variation", "Guide linear movement", "Reduce vibrations"],
    correctAnswer: 1
  },
  {
    id: 17,
    question: "The component designed to store and release energy in mechanical systems is:",
    options: ["Spring", "Bearing", "Shaft", "Belt"],
    correctAnswer: 0
  },
  {
    id: 18,
    question: "Which component reduces vibration and noise in machine operation?",
    options: ["Motor", "Damper", "Gearbox", "Coupling"],
    correctAnswer: 1
  },
  {
    id: 19,
    question: "The belt in a pulley system is used to:",
    options: ["Reduce friction", "Transmit motion and power", "Support shaft load", "Lock components"],
    correctAnswer: 1
  },
  {
    id: 20,
    question: "Which component is critical for operator safety by covering hazardous areas?",
    options: ["Bearing", "Protective Guard", "Gearbox", "Frame"],
    correctAnswer: 1
  }
  ];



  // Select the appropriate quiz based on the module
  const getQuizQuestions = () => {
    switch(module.id) {
      case 1:
        return mounterBasicsQuestions;
      case 2:
        return typesOfHeadQuestions;
      case 3:
        return mounterComponentsQuestions;
      default:
        return mounterBasicsQuestions;
    }
  };

  const quizQuestions = getQuizQuestions();

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: answerIndex
    });
  };

  const calculateScore = () => {
    let correct = 0;
    quizQuestions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correct++;
      }
    });
    const percentage = (correct / quizQuestions.length) * 100;
    setScore(percentage);
    setShowResults(true);
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateScore();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleQuizCompletion = () => {
    onComplete(score >= 70);
  };

  const handleRetakeQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
  };

  const handleReviewModuleClick = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
    onReviewModule();
  };

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h2>Quiz: {module.title}</h2>
        <p>Answer all {quizQuestions.length} questions to complete the module. You need 70% to pass.</p>
      </div>
      
      {!showResults ? (
        <div className="quiz-content">
          <div className="question-progress">
            Question {currentQuestion + 1} of {quizQuestions.length}
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div className="question-card">
            <h3>{quizQuestions[currentQuestion].question}</h3>
            <div className="options">
              {quizQuestions[currentQuestion].options.map((option, index) => (
                <div 
                  key={index}
                  className={`option ${selectedAnswers[currentQuestion] === index ? 'selected' : ''}`}
                  onClick={() => handleAnswerSelect(currentQuestion, index)}
                >
                  <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                  <span className="option-text">{option}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="quiz-navigation">
            <button 
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="btn-secondary"
            >
              Previous
            </button>
            <span className="question-counter">
              {currentQuestion + 1} / {quizQuestions.length}
            </span>
            <button 
              onClick={handleNext}
              className="btn-primary"
              disabled={selectedAnswers[currentQuestion] === undefined}
            >
              {currentQuestion === quizQuestions.length - 1 ? 'Submit Quiz' : 'Next Question'}
            </button>
          </div>
        </div>
      ) : (
        <div className="quiz-results">
          <div className={`result-card ${score >= 70 ? 'passed' : 'failed'}`}>
            <h3>{score >= 70 ? 'Congratulations!' : 'Quiz Failed'}</h3>
            <div className="score-display">
              <div className="score-circle">
                <span>{Math.round(score)}%</span>
              </div>
              <div className="score-details">
                <p>Your score: {Math.round(score)}%</p>
                <p>Passing score: 70%</p>
                <p>
                  You answered {Object.values(selectedAnswers).filter((answer, index) => 
                    answer === quizQuestions[index].correctAnswer).length} out of {quizQuestions.length} questions correctly.
                </p>
              </div>
            </div>
            <p className="result-message">
              {score >= 70 
                ? `You passed the quiz! You can now ${module.id === 3 ? 'complete the course' : 'proceed to the next module'}.`
                : `Your score is below the required 70%. Please review the material and try again.`
              }
            </p>
            <div className="result-actions">
              {score >= 70 ? (
                <button 
                  onClick={handleQuizCompletion}
                  className="btn-primary"
                >
                  {module.id === 3 ? 'Complete Course' : 'Continue to Next Module'}
                </button>
              ) : (
                <>
                  <button 
                    onClick={handleRetakeQuiz}
                    className="btn-primary"
                  >
                    Retake Quiz
                  </button>
                  <button 
                    onClick={handleReviewModuleClick}
                    className="btn-secondary"
                  >
                    Review Module Again
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Quiz;