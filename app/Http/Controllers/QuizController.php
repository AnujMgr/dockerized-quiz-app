<?php

namespace App\Http\Controllers;

use App\DataTables\QuestionsDataTable;
use App\DataTables\QuizDataDataTable;
use App\Models\Question;
use App\Models\Quiz;
use App\Models\Round;
use Inertia\Inertia;
use Illuminate\Http\Request;

class QuizController extends Controller
{
    public function questions(QuizDataDataTable $dataTable)
    {
        return $dataTable->render('backend.quiz.index');
    }

    public function create()
    {
        return view('backend.quiz.create');
    }

    public function edit(Quiz $quiz)
    {
        return view('backend.quiz.edit', compact('quiz'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'description' => 'required',
            'status' => 'required',
        ]);

        // if status == active then set all other quizzes to inactive
        if ($request->status == 'active') {
            Quiz::where('status', 'active')->update(['status' => 'inactive']);
        }

        Quiz::create($request->all());

        return redirect()->route('admin.quizzes')->with('success', 'Quiz created successfully.');
    }

    public function update(Request $request, Quiz $quiz)
    {
        $request->validate([
            'name' => 'required',
            'description' => 'required',
            'status' => 'required',
        ]);

        // if status == active then set all other quizzes to inactive
        if ($request->status == 'active') {
            Quiz::where('status', 'active')->update(['status' => 'inactive']);
        }

        $quiz->update($request->all());

        return redirect()->route('admin.quizzes')->with('success', 'Quiz updated successfully.');
    }

    public function show()
    {
        // order by date 
        $quiz = Quiz::with('rounds')->orderBy('updated_at', 'desc')->where('status', 'active')->first();
        if (!$quiz) {
            return redirect()->route('home')->with('error', 'No active quiz found.');
        }

        $rounds = $quiz->rounds;
        if (!$rounds) {
            return redirect()->route('home')->with('error', 'No rounds found for the active quiz.');
        }
        $data = [];
        foreach ($rounds as $index => $round) {
            info($round);
            $no_of_questions = $round->type == 'rapid_fire' ? 20 : 8;
            // take random questions
            $questions = Question::where('round_id', $round->id)->inRandomOrder()->take($no_of_questions)->get();
            $round->questions = $questions;
            $questionData = [];

            foreach ($questions as $question) {
                $q_data = [
                    'question' => $question->question,
                    'options' => $question->options,
                    'answer' => $question->options[$question->answer],
                    // image with full path
                    'image' => $question->image ? asset('storage/' . $question->image) : null,
                ];
                array_push($questionData, $q_data);
            }

            // Add the round to the data array
            $items = [
                'round' => $index,
                'type' => $round->type,
                'round_name' => $round->name,
                'round_description' => $round->description,
                'total_questions' => collect($questionData)->count(),
                'questions' => $questionData,
            ];

            array_push($data, $items);
        }
        return Inertia::render('Quiz', ['data' => $data]);
    }

    public function destroy(Quiz $quiz)
    {
        $quiz->delete();

        return redirect()->route('admin.quizzes')->with('success', 'Quiz deleted successfully.');
    }
}
