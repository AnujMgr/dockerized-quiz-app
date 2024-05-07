<?php

namespace App\DataTables;

use App\Models\Quiz;
use App\Models\QuizDatum;
use Illuminate\Database\Eloquent\Builder as QueryBuilder;
use Yajra\DataTables\EloquentDataTable;
use Yajra\DataTables\Html\Builder as HtmlBuilder;
use Yajra\DataTables\Html\Button;
use Yajra\DataTables\Html\Column;
use Yajra\DataTables\Html\Editor\Editor;
use Yajra\DataTables\Html\Editor\Fields;
use Yajra\DataTables\Services\DataTable;

class QuizDataDataTable extends DataTable
{
    /**
     * Build DataTable class.
     *
     * @param QueryBuilder $query Results from query() method.
     * @return \Yajra\DataTables\EloquentDataTable
     */
    public function dataTable(QueryBuilder $query): EloquentDataTable
    {
        return (new EloquentDataTable($query))
            ->addColumn('action', 'quizdata.action')
            ->setRowId('id');
    }

    /**
     * Get query source of dataTable.
     *
     * @param \App\Models\QuizDatum $model
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function query(Quiz $model): QueryBuilder
    {
        return $model->newQuery();
    }

    /**
     * Optional method if you want to use html builder.
     *
     * @return \Yajra\DataTables\Html\Builder
     */
    public function html(): HtmlBuilder
    {
        return $this->builder()
            ->setTableId('quizdata-table')
            ->columns($this->getColumns())
            ->minifiedAjax()
            //->dom('Bfrtip')
            ->orderBy(5)
            ->selectStyleSingle()
            ->buttons([
                Button::make('excel')->text('Add Quiz')->titleAttr('Add Quiz')->className('btn btn-primary')->action('function() {
                    window.location = "/admin/quizzes/create";
                }'),
            ]);
    }

    /**
     * Get the dataTable columns definition.
     *
     * @return array
     */
    public function getColumns(): array
    {
        return [
            Column::make('id'),
            Column::make('name'),
            // strip html tags
            Column::make('description')->title('Description')->render('function() {
                return data.replace(/<[^>]*>/g, "");
            }'),
            Column::make('status')->render('function() {
                return data == "active" ? `<span class="badge bg-primary">Active</span>` : `<span class="badge bg-success">Inactive</span>`;
            }'),
            Column::make('updated_at')->render('function() {
                return new Date(data).toLocaleDateString();
            }'),
            Column::make('id')->title('Action')->render('function() {
                // show modal on click
                return `
                    <a href="/admin/quizzes/${data}">
                        <button type="button" class="btn btn-primary">Edit</button>
                    </a>
                    <button onclick="deleteQuiz(${data})" type="button" class="btn btn-danger">Delete</button>
                 `;
            }'),
        ];
    }

    /**
     * Get filename for export.
     *
     * @return string
     */
    protected function filename(): string
    {
        return 'QuizData_' . date('YmdHis');
    }
}
