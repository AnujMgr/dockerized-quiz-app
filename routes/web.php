<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\QuestionController;
use App\Http\Controllers\QuizController;
use App\Http\Controllers\RoundController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use SebastianBergmann\CodeCoverage\Report\Html\Dashboard;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/', function () {
        return Inertia::render('Home', [
            // 'canLogin' => Route::has('login'),
            // 'canRegister' => Route::has('register'),
            'laravelVersion' => Application::VERSION,
            'phpVersion' => PHP_VERSION,
        ]);
    })->name('home');
    Route::get('/quiz', [QuizController::class, 'show'])->name('quiz');
});

Route::group(['prefix' => 'admin', 'middleware' => ['auth', 'is_admin']], function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('admin.dashboard');

    Route::get('/quizzes', [QuizController::class, 'questions'])->name('admin.quizzes');
    Route::get('/quizzes/create', [QuizController::class, 'create'])->name('admin.quizzes.create');
    Route::post('/quizzes', [QuizController::class, 'store'])->name('admin.quizzes.store');
    Route::get('/quizzes/{quiz}', [QuizController::class, 'edit'])->name('admin.quizzes.edit');
    Route::put('/quizzes/{quiz}', [QuizController::class, 'update'])->name('admin.quizzes.update');
    Route::delete('/quizzes/{quiz}', [QuizController::class, 'destroy'])->name('admin.quizzes.destroy');

    Route::get('/questions', [QuestionController::class, 'questions'])->name('admin.questions');
    Route::get('/questions/create', [QuestionController::class, 'create'])->name('admin.questions.create');
    Route::get('/questions/{question}', [QuestionController::class, 'edit'])->name('admin.questions.edit');
    Route::post('/questions', [QuestionController::class, 'store'])->name('admin.questions.store');
    Route::delete('/questions/{question}', [QuestionController::class, 'destroy'])->name('admin.questions.destroy');
    Route::put('/questions/{question}', [QuestionController::class, 'update'])->name('admin.questions.update');

    Route::get('/rounds', [RoundController::class, 'index'])->name('admin.rounds');
    Route::get('/rounds/create', [RoundController::class, 'create'])->name('admin.rounds.create');
    Route::get('/rounds/{round}', [RoundController::class, 'edit'])->name('admin.rounds.edit');
    Route::post('/rounds', [RoundController::class, 'store'])->name('admin.rounds.store');
    Route::delete('/rounds/{round}', [RoundController::class, 'destroy'])->name('admin.rounds.destroy');
    Route::put('/rounds/{round}', [RoundController::class, 'update'])->name('admin.rounds.update');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
