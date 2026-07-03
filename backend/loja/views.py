from rest_framework import viewsets
from .models import Produto, Carrinho
from .serializers import ProdutoSerializer, CarrinhoSerializer
from .models import Produto, Carrinho, Pedido
from .serializers import ProdutoSerializer, CarrinhoSerializer, PedidoSerializer

class PedidoViewSet(viewsets.ModelViewSet):
    queryset = Pedido.objects.all()
    serializer_class = PedidoSerializer

class ProdutoViewSet(viewsets.ModelViewSet):
    queryset = Produto.objects.all()
    serializer_class = ProdutoSerializer

class CarrinhoViewSet(viewsets.ModelViewSet):
    queryset = Carrinho.objects.all()
    serializer_class = CarrinhoSerializer


