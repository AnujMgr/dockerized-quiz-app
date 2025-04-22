<?php

namespace App\Http\Controllers;

use App\DataTables\QuestionsDataTable;
use App\Models\Question;
use App\Models\Round;
use Illuminate\Http\Request;

class QuestionController extends Controller
{
    public function questions(QuestionsDataTable $dataTable)
    {
        return $dataTable->render('backend.questions.index');
    }

    public function create()
    {
        $rounds = Round::all();
        return view('backend.questions.create', ['rounds' => $rounds]);
    }

    public function edit(Question $question)
    {
        $rounds = Round::all();
        return view('backend.questions.edit', ['question' => $question, 'rounds' => $rounds]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'round_id' => 'required',
            'question' => 'required',
            'options' => 'required',
            'answer' => 'required',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ]);

        $data = $request->all();

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('uploads', 'public');
        }

        Question::create($data);

        return redirect()->route('admin.questions')->with('success', 'Question created successfully.');
    }

    public function update(Request $request, Question $question)
    {
        $data = $request->validate([
            'round_id' => 'required',
            'question' => 'required',
            'options' => 'required',
            'answer' => 'required',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('uploads', 'public');
        }
        if (!$request->hasFile('image')) {
            $data['image'] = null;
        }

        $question->update($data);
        return redirect()->route('admin.questions')->with('success', 'Question updated successfully.');
    }

    public function destroy(Question $question)
    {
        $question->delete();

        return redirect()->route('admin.questions')->with('success', 'Question deleted successfully.');
    }
}
