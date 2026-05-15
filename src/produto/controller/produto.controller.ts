import { Produto } from '../entities/produto.entity';
import { ProdutoService } from './../service/produto.service';
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";



@Controller("/produtos")
export class ProdutoController {
    constructor(private readonly produtoService: ProdutoService) { }

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Produto[]> {
        return this.produtoService.findall();
    }

    @Get('/:id')
    @HttpCode(HttpStatus.OK)
    findByid(@Param('id', ParseIntPipe) id: number): Promise<Produto> {
        return this.produtoService.findById(id);
    }

    @Get('/descricao/:descricao')
    @HttpCode(HttpStatus.OK)
    findByAllDescricao(@Param('descricao') descricao: string): Promise<Produto[]> {
        return this.produtoService.findAllByDescricao(descricao);
    }
    
    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() produto: Produto): Promise<Produto> {
        return this.produtoService.create(produto);
    }

    // @Put()
    // @HttpCode(HttpStatus.OK)
    // update(@Body() produto: Produto): Promise<Produto> {
    //     return this.produtoService.update(produto);
    // }

    @Put('/:id')
    @HttpCode(HttpStatus.OK)
    update(
    @Param('id', ParseIntPipe) id: number,
    @Body() produto: Produto
    ): Promise<Produto> {
    return this.produtoService.update(id, produto);
    }
    

    @Delete('/:id')
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param('id', ParseIntPipe) id: number){
        return this.produtoService.delete(id);
    }




}