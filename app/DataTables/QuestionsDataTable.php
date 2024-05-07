<?php

namespace App\DataTables;

use App\Models\Question;
use Illuminate\Database\Eloquent\Builder as QueryBuilder;
use Yajra\DataTables\EloquentDataTable;
use Yajra\DataTables\Html\Builder as HtmlBuilder;
use Yajra\DataTables\Html\Button;
use Yajra\DataTables\Html\Column;
use Yajra\DataTables\Html\Editor\Editor;
use Yajra\DataTables\Html\Editor\Fields;
use Yajra\DataTables\Services\DataTable;

class QuestionsDataTable extends DataTable
{
    protected array $actions = ['print', 'excel', 'myCustomAction'];

    /**
     * Build DataTable class.
     *
     * @param QueryBuilder $query Results from query() method.
     * @return \Yajra\DataTables\EloquentDataTable
     */
    public function dataTable(QueryBuilder $query): EloquentDataTable
    {
        return (new EloquentDataTable($query))
            ->addColumn('action', 'questions.action')
            ->rawColumns(['question'])
            ->setRowId('id');
    }

    /**
     * Get query source of dataTable.
     *
     * @param \App\Models\Question $model
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function query(Question $model): QueryBuilder
    {
        // order by updated_at desc
        // return $model::with('round')->newQuery();
        return $model::with('round')->orderBy('updated_at', 'desc')->newQuery();
    }

    /**
     * Optional method if you want to use html builder.
     *
     * @return \Yajra\DataTables\Html\Builder
     */
    public function html(): HtmlBuilder
    {
        return $this->builder()
            ->setTableId('questions-table')
            ->columns($this->getColumns())
            ->minifiedAjax()
            ->dom('<"d-flex justify-content-between"Bf>rt<"d-flex justify-content-between" <"d-flex align-items-baseline text-xs gap-2" li>p>')
            ->orderBy(4)
            ->selectStyleSingle()
            ->buttons([
                Button::make('excel')->text('Add Question')->titleAttr('Add Question')->className('btn btn-primary')->action('function() {
                    window.location = "/admin/questions/create";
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
            Column::make('question'),
            Column::make('round.name'),
            Column::make('updated_at')->title('Last Updated')->render('function() {
                return new Date(data).toLocaleDateString();
            }'),
            Column::make('id')->title('Action')->render('function() {
                // show modal on click
                return `
                    <a href="/admin/questions/${data}">
                        <button type="button" class="btn btn-primary">Edit</button>
                    </a>
                    <button onclick="deletePost(${data})" type="button" class="btn btn-danger">Delete</button>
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
        return 'Questions_' . date('YmdHis');
    }

    public function myCustomAction()
    {
        //...your code here.
    }
}
